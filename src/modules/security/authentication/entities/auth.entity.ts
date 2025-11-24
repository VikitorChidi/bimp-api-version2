import { AbstractEntity } from "@common/base.entity";
import { Column, Entity, JoinColumn, OneToOne } from "typeorm";
import {User} from "@user-domain/user/entities/user.entity";

@Entity({ name: "auths" })
export class Auth extends AbstractEntity {
  @Column({ name: 'password_hash', type: 'varchar'})
  passwordHash?: string;

  @Column({ name: 'password_reset_date', type: 'timestamp', nullable: true })
  passwordResetDate?: Date;

  @Column({ name: 'failed_login_count', type: 'int', default: 0 })
  failedLoginCount?: number;

  @Column({ name: 'refresh_token', type: 'varchar', nullable: true })
  refreshToken?: string;

  @Column({ name: 'last_login', type: 'timestamp', nullable: true })
  lastLogin?: Date;

  @Column({ name: 'last_google_sign_in', type: 'timestamp', nullable: true })
  lastGoogleSignIn?: Date;

  @Column({ name: 'verified', type: 'boolean', default: false })
  verified: boolean;

  @Column({ name: 'verification_date', type: 'timestamp', nullable: true })
  verificationDate: Date;

  @OneToOne(() => User, (user) => user.auth)
  @JoinColumn({ name: 'user_id' })
  user: User;
}
