import {Column, Entity, JoinColumn, ManyToOne, OneToOne} from "typeorm";
import {ScopeEntity} from "@common/scope.entity";
import {User} from "@user-domain/user/entities/user.entity";
import {NotificationSetting} from "@settings-domain/notification-setting/entities/notification-setting.entity";

@Entity({name: 'settings'})
export class Setting extends ScopeEntity {
    @Column({name: 'account_details', type: 'json', default: '{}'})
    accountDetails: object;

    @OneToOne(() => NotificationSetting, {cascade: true, nullable: true})
    @JoinColumn({name: 'notification_id'})
    notification: NotificationSetting;

    @ManyToOne(() => User, {nullable: false})
    @JoinColumn({name: 'user_id'})
    user: User;
}
