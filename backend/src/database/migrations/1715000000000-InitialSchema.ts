import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialSchema1715000000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Enums
    await queryRunner.query(`CREATE TYPE "user_role_enum" AS ENUM('ADMIN', 'BARBER', 'CLIENT')`);
    await queryRunner.query(`CREATE TYPE "booking_status_enum" AS ENUM('PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED', 'NO_SHOW')`);
    await queryRunner.query(`CREATE TYPE "queue_status_enum" AS ENUM('WAITING', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED')`);
    await queryRunner.query(`CREATE TYPE "loyalty_tier_enum" AS ENUM('BRONZE', 'SILVER', 'GOLD', 'PLATINUM')`);
    await queryRunner.query(`CREATE TYPE "notification_type_enum" AS ENUM('SMS', 'EMAIL')`);
    await queryRunner.query(`CREATE TYPE "notification_status_enum" AS ENUM('PENDING', 'SENT', 'FAILED')`);
    await queryRunner.query(`CREATE TYPE "payment_status_enum" AS ENUM('PENDING', 'PAID', 'FAILED', 'REFUNDED')`);

    // Tables
    await queryRunner.query(`
      CREATE TABLE "users" (
        "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
        "email" varchar UNIQUE NOT NULL,
        "password_hash" varchar NOT NULL,
        "full_name" varchar NOT NULL,
        "role" "user_role_enum" DEFAULT 'CLIENT',
        "created_at" timestamp DEFAULT now(),
        "updated_at" timestamp DEFAULT now(),
        "deleted_at" timestamp
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "barbers" (
        "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
        "user_id" uuid NOT NULL REFERENCES "users"("id"),
        "specialties" jsonb,
        "working_hours" jsonb NOT NULL,
        "is_active" boolean DEFAULT true,
        "created_at" timestamp DEFAULT now(),
        "updated_at" timestamp DEFAULT now(),
        "deleted_at" timestamp
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "clients" (
        "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
        "user_id" uuid REFERENCES "users"("id"),
        "phone" varchar UNIQUE NOT NULL,
        "visit_count" int DEFAULT 0,
        "notes" text,
        "created_at" timestamp DEFAULT now(),
        "updated_at" timestamp DEFAULT now(),
        "deleted_at" timestamp
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "services" (
        "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
        "name" varchar NOT NULL,
        "description" text,
        "duration" int NOT NULL,
        "price" decimal(10,2) NOT NULL,
        "category" varchar NOT NULL,
        "created_at" timestamp DEFAULT now(),
        "updated_at" timestamp DEFAULT now(),
        "deleted_at" timestamp
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "bookings" (
        "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
        "barber_id" uuid NOT NULL REFERENCES "barbers"("id"),
        "client_id" uuid NOT NULL REFERENCES "clients"("id"),
        "start_time" timestamp NOT NULL,
        "end_time" timestamp NOT NULL,
        "status" "booking_status_enum" DEFAULT 'PENDING',
        "total_price" decimal(10,2) NOT NULL,
        "created_at" timestamp DEFAULT now(),
        "updated_at" timestamp DEFAULT now(),
        "deleted_at" timestamp
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "booking_services" (
        "booking_id" uuid REFERENCES "bookings"("id") ON DELETE CASCADE,
        "service_id" uuid REFERENCES "services"("id") ON DELETE CASCADE,
        PRIMARY KEY ("booking_id", "service_id")
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "queue_entries" (
        "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
        "client_id" uuid NOT NULL REFERENCES "clients"("id"),
        "barber_id" uuid REFERENCES "barbers"("id"),
        "position" int NOT NULL,
        "status" "queue_status_enum" DEFAULT 'WAITING',
        "estimated_wait" int NOT NULL,
        "created_at" timestamp DEFAULT now(),
        "updated_at" timestamp DEFAULT now(),
        "deleted_at" timestamp
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "loyalty_cards" (
        "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
        "client_id" uuid NOT NULL UNIQUE REFERENCES "clients"("id"),
        "points" int DEFAULT 0,
        "tier" "loyalty_tier_enum" DEFAULT 'BRONZE',
        "rewards" jsonb,
        "created_at" timestamp DEFAULT now(),
        "updated_at" timestamp DEFAULT now(),
        "deleted_at" timestamp
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "notifications" (
        "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
        "client_id" uuid NOT NULL REFERENCES "clients"("id"),
        "type" "notification_type_enum" NOT NULL,
        "content" text NOT NULL,
        "scheduled_at" timestamp NOT NULL,
        "sent_at" timestamp,
        "status" "notification_status_enum" DEFAULT 'PENDING',
        "created_at" timestamp DEFAULT now(),
        "updated_at" timestamp DEFAULT now(),
        "deleted_at" timestamp
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "payments" (
        "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
        "booking_id" uuid NOT NULL UNIQUE REFERENCES "bookings"("id"),
        "amount" decimal(10,2) NOT NULL,
        "stripe_id" varchar UNIQUE,
        "status" "payment_status_enum" DEFAULT 'PENDING',
        "created_at" timestamp DEFAULT now(),
        "updated_at" timestamp DEFAULT now(),
        "deleted_at" timestamp
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "commissions" (
        "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
        "barber_id" uuid NOT NULL REFERENCES "barbers"("id"),
        "booking_id" uuid NOT NULL UNIQUE REFERENCES "bookings"("id"),
        "amount" decimal(10,2) NOT NULL,
        "rate" decimal(5,2) NOT NULL,
        "paid_at" timestamp,
        "created_at" timestamp DEFAULT now(),
        "updated_at" timestamp DEFAULT now(),
        "deleted_at" timestamp
      )
    `);

    // Indexes
    await queryRunner.query(`CREATE INDEX "idx_user_email" ON "users"("email")`);
    await queryRunner.query(`CREATE INDEX "idx_client_phone" ON "clients"("phone")`);
    await queryRunner.query(`CREATE INDEX "idx_booking_barber" ON "bookings"("barber_id")`);
    await queryRunner.query(`CREATE INDEX "idx_booking_client" ON "bookings"("client_id")`);
    await queryRunner.query(`CREATE INDEX "idx_booking_start_time" ON "bookings"("start_time")`);
    await queryRunner.query(`CREATE INDEX "idx_queue_status" ON "queue_entries"("status")`);
    await queryRunner.query(`CREATE INDEX "idx_notification_scheduled" ON "notifications"("scheduled_at")`);
    await queryRunner.query(`CREATE INDEX "idx_payment_stripe" ON "payments"("stripe_id")`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "commissions"`);
    await queryRunner.query(`DROP TABLE "payments"`);
    await queryRunner.query(`DROP TABLE "notifications"`);
    await queryRunner.query(`DROP TABLE "loyalty_cards"`);
    await queryRunner.query(`DROP TABLE "queue_entries"`);
    await queryRunner.query(`DROP TABLE "booking_services"`);
    await queryRunner.query(`DROP TABLE "bookings"`);
    await queryRunner.query(`DROP TABLE "services"`);
    await queryRunner.query(`DROP TABLE "clients"`);
    await queryRunner.query(`DROP TABLE "barbers"`);
    await queryRunner.query(`DROP TABLE "users"`);

    await queryRunner.query(`DROP TYPE "payment_status_enum"`);
    await queryRunner.query(`DROP TYPE "notification_status_enum"`);
    await queryRunner.query(`DROP TYPE "notification_type_enum"`);
    await queryRunner.query(`DROP TYPE "loyalty_tier_enum"`);
    await queryRunner.query(`DROP TYPE "queue_status_enum"`);
    await queryRunner.query(`DROP TYPE "booking_status_enum"`);
    await queryRunner.query(`DROP TYPE "user_role_enum"`);
  }
}