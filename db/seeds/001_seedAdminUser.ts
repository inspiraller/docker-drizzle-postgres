import * as bcrypt from 'bcryptjs';
import { users, strapiRoles, usersRoles } from '@db/schema'; // your Drizzle table definitions
import { eq } from 'drizzle-orm';

export async function seed(db: any) {
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminEmail || !adminPassword)
    throw new Error('Missing ADMIN_EMAIL or ADMIN_PASSWORD');

  const hashedPassword = bcrypt.hashSync(adminPassword, 10);

  const [adminUser] = await db
    .insert(users)
    .values({
      username: 'admin',
      email: adminEmail,
      password: hashedPassword,
      confirmed: true,
      blocked: false,
    })
    .returning();

  const [adminRole] = await db
    .select()
    .from(strapiRoles)
    .where(eq(strapiRoles.type, 'admin'))
    .limit(1);

  if (adminRole && adminUser) {
    await db.insert(usersRoles).values({
      userId: adminUser.id,
      roleId: adminRole.id,
    });
  }
}
