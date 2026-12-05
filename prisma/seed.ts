import bcrypt from "bcryptjs";
import { prisma } from "../src/lib/db";
import { SHARE_LINE, WITHIN_LINE, fileGap } from "../src/lib/gap";
import { enqueueBeatGap, processDueJobs } from "../src/lib/jobs";
import { PERMISSIONS, STAFF_EXCLUDED, USER_PERMISSIONS } from "../src/lib/permissions";

function article(blocks: string[]) {
  return blocks.join("\n\n");
}

function daysAgo(days: number) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  date.setHours(9, 0, 0, 0);
  return date;
}

async function main() {
  await prisma.job.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.beatGap.deleteMany();
  await prisma.reading.deleteMany();
  await prisma.baseline.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.rolePermission.deleteMany();
  await prisma.user.deleteMany();
  await prisma.permission.deleteMany();
  await prisma.role.deleteMany();
  await prisma.mediaAsset.deleteMany();
  await prisma.setting.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.pricingPlan.deleteMany();

  const permissionRows = [];
  for (const item of PERMISSIONS) {
    permissionRows.push(await prisma.permission.create({ data: item }));
  }
  const excluded = new Set<string>(STAFF_EXCLUDED);
  const userKeys = new Set<string>(USER_PERMISSIONS);

  const adminRole = await prisma.role.create({
    data: {
      name: "ADMIN",
      description: "Full control of this Beat Gap install, including role permissions, account deletion, and every log.",
    },
  });
  const staffRole = await prisma.role.create({
    data: {
      name: "STAFF",
      description: "Admin desk. Edit logs, run BEAT_GAP, and manage the journal. Cannot edit roles or delete accounts.",
    },
  });
  const userRole = await prisma.role.create({
    data: {
      name: "USER",
      description: "Personal log. Set your own baseline and type HRV numbers you read yourself.",
    },
  });

  await prisma.rolePermission.createMany({
    data: permissionRows.map((permission) => ({ roleId: adminRole.id, permissionId: permission.id })),
  });
  await prisma.rolePermission.createMany({
    data: permissionRows
      .filter((permission) => !excluded.has(permission.key))
      .map((permission) => ({ roleId: staffRole.id, permissionId: permission.id })),
  });
  await prisma.rolePermission.createMany({
    data: permissionRows
      .filter((permission) => userKeys.has(permission.key))
      .map((permission) => ({ roleId: userRole.id, permissionId: permission.id })),
  });

  const [adminHash, staffHash, userHash] = await Promise.all([
    bcrypt.hash("Admin12345!", 10),
    bcrypt.hash("Staff12345!", 10),
    bcrypt.hash("User12345!", 10),
  ]);

  const admin = await prisma.user.create({
    data: {
      name: "Ellis Ward",
      email: "admin@beatgap.test",
      passwordHash: adminHash,
      phone: "555-0160",
      address: "18 Graphite Court",
      roleId: adminRole.id,
      notifyOnGap: true,
    },
  });
  const staff = await prisma.user.create({
    data: {
      name: "Priya Sen",
      email: "staff@beatgap.test",
      passwordHash: staffHash,
      phone: "555-0164",
      address: "7 Mint Lane",
      roleId: staffRole.id,
      notifyOnGap: true,
    },
  });
  const member = await prisma.user.create({
    data: {
      name: "Jonah Okoye",
      email: "user@beatgap.test",
      passwordHash: userHash,
      phone: "555-0177",
      address: "42 Tick Street",
      roleId: userRole.id,
      notifyOnGap: true,
    },
  });

  const settings: Array<[string, string]> = [
    ["companyName", "Beat Gap"],
    ["supportEmail", "hello@beatgap.test"],
    ["ledgerName", "Personal log"],
    ["gapEnabled", "true"],
  ];
  for (const [key, value] of settings) {
    await prisma.setting.create({ data: { key, value } });
  }

  await prisma.blogPost.createMany({
    data: [
      {
        slug: "typing-the-number-you-already-see",
        title: "Typing the number you already see",
        excerpt: "Beat Gap starts after a screen you own has already shown a millisecond figure. You type it. Nothing pairs.",
        authorName: "Ellis Ward",
        published: true,
        content: article([
          "Beat Gap starts after you already have a number. You look at a screen you own: a watch face, a chest strap display, or a phone app you opened yourself. You type the milliseconds. There is no pairing screen, no Bluetooth permission, and no account with a wearable company inside this app.",
          "The figure people often mean is a heart rate variability number reported in milliseconds. Different devices use different calculations and different time windows. Beat Gap does not convert between them and does not ask which algorithm produced the figure. It stores the integer you typed.",
          "A useful habit is to write, in the source field, where you read it. Watch face after sitting is enough. That note is for you later, when two numbers look far apart and you want to remember they came from different screens.",
          "The app will not pull yesterday's number for you. If you did not type it, it is not in the log. Saving a reading queues a job named BEAT_GAP. The sentence appears after that job runs, from the admin button or from npm run jobs.",
        ]),
      },
      {
        slug: "what-the-beat-gap-files",
        title: "What the beat gap files",
        excerpt: "The job subtracts the baseline from today and stores one of two sentences. It does not diagnose stress.",
        authorName: "Ellis Ward",
        published: true,
        content: article([
          "The job is named BEAT_GAP. It subtracts. The gap equals the milliseconds you typed for that reading minus the baseline milliseconds you set.",
          "If the reading is 20 or more below the baseline, the stored sentence is: Share this number with a clinician if you want.",
          "Otherwise the stored sentence is: Within 20 ms of the baseline you set. That otherwise branch includes a smaller dip, the same number, and a higher number. Beat Gap does not file a third sentence.",
          "None of this is a stress diagnosis. A lower millisecond figure can come from the time of day, a short sample, a different device, or ordinary day-to-day movement in the number. The app does not decide why the number moved. It files the subtraction and one of the two sentences.",
          "gapEnabled is the switch. When it is off, BEAT_GAP records a skip and leaves any stored gap as it was. When it is on, the next run rewrites the gap from the reading and the current baseline.",
        ]),
      },
      {
        slug: "choosing-a-baseline-in-milliseconds",
        title: "Choosing a baseline in milliseconds",
        excerpt: "The baseline is a number you type. Beat Gap does not suggest a healthy range and does not compute one from your history.",
        authorName: "Priya Sen",
        published: true,
        content: article([
          "The baseline is a number you type. Beat Gap does not suggest a healthy range and does not compute one from your history.",
          "Some people type a quiet morning figure they want to compare later days against. Some type a number they already discussed with a clinician. Either way, the baseline is yours to change. When you change it, the next job run refiles each reading against the new baseline.",
          "Keep the baseline in milliseconds, the same unit as the readings. Do not type a heart rate in beats per minute into this field. If the screen shows both a heart rate and a variability number, type the variability number, the one labeled in milliseconds.",
          "You can keep a short note on the baseline, such as the day you chose it and which screen you read. The desk shows that note beside the current number.",
        ]),
      },
      {
        slug: "two-worked-examples",
        title: "Two worked examples from the seed",
        excerpt: "A baseline of 60 ms, a reading of 35 ms, and a reading of 55 ms show both filed sentences.",
        authorName: "Ellis Ward",
        published: true,
        content: article([
          "The seed on a fresh install uses a baseline of 60 milliseconds for the member log.",
          "One reading is 35 milliseconds. The gap is 35 minus 60, which is -25. Thirty-five is 25 below 60, and 25 is more than 20, so the filed line is: Share this number with a clinician if you want.",
          "The other reading is 55 milliseconds. The gap is 55 minus 60, which is -5. Fifty-five is only 5 below 60, so the filed line is: Within 20 ms of the baseline you set.",
          "These two rows are in the seed so a new install can show both sentences without anyone connecting a device. You can export both rows to CSV, including the baseline, the gap, and the sentence. Beat Gap does not diagnose stress in either row.",
        ]),
      },
    ],
  });

  await prisma.testimonial.createMany({
    data: [
      {
        name: "Mara Ellison",
        role: "Keeps a paper log too",
        quote: "I type the millisecond number from my watch after I sit down. Beat Gap never asks to pair.",
        sortOrder: 1,
        published: true,
      },
      {
        name: "Chris Adelayo",
        role: "Weekday desk",
        quote: "The gap is today minus the baseline I typed. I can explain the subtraction to someone else.",
        sortOrder: 2,
        published: true,
      },
      {
        name: "Helen Cho",
        role: "Reads a chest strap screen",
        quote: "When the share sentence shows up, it is a sentence I can read to a clinician if I want. It does not tell me I am stressed.",
        sortOrder: 3,
        published: true,
      },
    ],
  });

  await prisma.pricingPlan.createMany({
    data: [
      {
        name: "Personal",
        price: "$0",
        period: "on this install",
        description: "One baseline and the readings you type. CSV of your own rows.",
        features: "Baseline in milliseconds\nTyped HRV readings\nBEAT_GAP sentences\nYour own CSV",
        highlighted: true,
        sortOrder: 1,
      },
      {
        name: "Household",
        price: "$0",
        period: "listed, not sold",
        description: "A second member log on the same install. Still no device connection and no checkout.",
        features: "Separate baselines\nEach person sees their own rows\nNo payment is collected here",
        highlighted: false,
        sortOrder: 2,
      },
      {
        name: "Desk",
        price: "$0",
        period: "staff seat",
        description: "A staff desk for people who bring their own numbers to a visit. Still not a diagnosis.",
        features: "Staff can read logs they are allowed to open\nBEAT_GAP queue and admin button\nStaff cannot edit roles or delete accounts",
        highlighted: false,
        sortOrder: 3,
      },
    ],
  });

  await prisma.mediaAsset.createMany({
    data: [
      {
        name: "Beat Gap mark",
        path: "/brand/mark.svg",
        mime: "image/svg+xml",
        note: "Graphite square with four mint ticks.",
      },
      {
        name: "Mint tick rule",
        path: "/brand/ticks.svg",
        mime: "image/svg+xml",
        note: "A row of mint ticks on a graphite baseline.",
      },
    ],
  });

  await prisma.contactMessage.create({
    data: {
      name: "Helen Cho",
      email: "helen.cho@example.com",
      subject: "Question about the two sentences",
      message:
        "I want to confirm the share sentence appears only when today is 20 or more milliseconds below the baseline I typed, and that neither sentence is a stress diagnosis.",
    },
  });

  await prisma.baseline.create({
    data: {
      userId: member.id,
      milliseconds: 60,
      note: "A seated morning number I chose as my own reference.",
    },
  });
  await prisma.baseline.create({
    data: {
      userId: staff.id,
      milliseconds: 48,
      note: "Read from the chest strap screen on a quiet Sunday.",
    },
  });
  await prisma.baseline.create({
    data: {
      userId: admin.id,
      milliseconds: 70,
      note: "A number Ellis already wrote in a paper notebook.",
    },
  });

  const memberLow = await prisma.reading.create({
    data: {
      userId: member.id,
      milliseconds: 35,
      sourceLabel: "Watch face",
      recordedOn: daysAgo(3),
      note: "Sat for a minute, then typed the millisecond figure on the watch.",
    },
  });
  const memberNear = await prisma.reading.create({
    data: {
      userId: member.id,
      milliseconds: 55,
      sourceLabel: "Chest strap screen",
      recordedOn: daysAgo(1),
      note: "Same unit as the baseline. Typed from the strap display, not a connection.",
    },
  });
  const staffLow = await prisma.reading.create({
    data: {
      userId: staff.id,
      milliseconds: 22,
      sourceLabel: "Watch face",
      recordedOn: daysAgo(12),
      note: "A lower figure from the watch after a short sample.",
    },
  });
  const staffNear = await prisma.reading.create({
    data: {
      userId: staff.id,
      milliseconds: 50,
      sourceLabel: "Phone app I already opened",
      recordedOn: daysAgo(4),
      note: "Slightly above the baseline Priya set.",
    },
  });
  const adminNear = await prisma.reading.create({
    data: {
      userId: admin.id,
      milliseconds: 68,
      sourceLabel: "Ring app screen",
      recordedOn: daysAgo(2),
      note: "Typed from a screen Ellis already had open.",
    },
  });

  const readingIds = [memberLow.id, memberNear.id, staffLow.id, staffNear.id, adminNear.id];
  for (const readingId of readingIds) {
    const job = await enqueueBeatGap(admin.id, readingId);
    if (!job) throw new Error(`Could not queue BEAT_GAP for ${readingId}.`);
  }

  const summary = await processDueJobs();
  if (summary.failed > 0 || summary.completed !== readingIds.length) {
    throw new Error(`BEAT_GAP seed did not finish. Completed ${summary.completed}, failed ${summary.failed}.`);
  }

  const mathLow = fileGap(35, 60);
  const mathNear = fileGap(55, 60);
  if (mathLow.gapMs !== -25 || mathLow.line !== SHARE_LINE || !mathLow.shareSuggested) {
    throw new Error("fileGap(35, 60) did not produce gap -25 and the share line.");
  }
  if (mathNear.gapMs !== -5 || mathNear.line !== WITHIN_LINE || mathNear.shareSuggested) {
    throw new Error("fileGap(55, 60) did not produce gap -5 and the within line.");
  }

  const stored = await prisma.beatGap.findMany({
    where: { reading: { userId: member.id } },
    include: { reading: true },
  });
  if (stored.length !== 2) {
    throw new Error(`Expected two filed gaps for the seeded member, found ${stored.length}.`);
  }
  const storedLow = stored.find((gap) => gap.todayMs === 35 && gap.reading.milliseconds === 35);
  const storedNear = stored.find((gap) => gap.todayMs === 55 && gap.reading.milliseconds === 55);
  if (!storedLow || storedLow.gapMs !== -25 || storedLow.baselineMs !== 60 || storedLow.line !== SHARE_LINE || !storedLow.shareSuggested) {
    throw new Error("Seeded 35 ms reading did not file gap -25 and the share line.");
  }
  if (!storedNear || storedNear.gapMs !== -5 || storedNear.baselineMs !== 60 || storedNear.line !== WITHIN_LINE || storedNear.shareSuggested) {
    throw new Error("Seeded 55 ms reading did not file gap -5 and the within line.");
  }

  const baseline = await prisma.baseline.findUnique({ where: { userId: member.id } });
  if (!baseline || baseline.milliseconds !== 60) {
    throw new Error("Seeded member baseline is not 60 ms.");
  }

  await prisma.job.create({
    data: {
      type: "BEAT_GAP",
      payload: JSON.stringify({ readingId: memberLow.id }),
      status: "pending",
      runAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
      createdById: admin.id,
    },
  });

  console.log(
    `Beat Gap seeded. ${member.email} baseline 60. Reading 35 gap ${storedLow.gapMs}: ${storedLow.line} Reading 55 gap ${storedNear.gapMs}: ${storedNear.line}`,
  );
}

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
