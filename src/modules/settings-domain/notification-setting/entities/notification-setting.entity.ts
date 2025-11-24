import {Column, Entity, JoinColumn, ManyToOne} from "typeorm";
import {ScopeEntity} from "@common/scope.entity";
import {AutoMap} from "@automapper/classes";
import {NotificationFrequency} from "@common/enumerations/notification_frequency.enum";
import {NotificationMethod} from "@common/enumerations/notification_method.enum";
import {User} from "@user-domain/user/entities/user.entity";

@Entity({name: 'notification_settings'})
export class NotificationSetting extends ScopeEntity {
    @Column({name: 'receive_new_listing_alerts', type: 'boolean', default: true})
    receiveNewListingAlerts: boolean = true;

    @Column({name: 'price_drop_notifications', type: 'boolean', default: true})
    priceDropNotifications: boolean = true;

    @Column({name: 'open_house_notifications', type: 'boolean', default: true})
    openHouseNotifications: boolean = true;

    @Column({name: 'status_change_notifications', type: 'boolean', default: true})
    statusChangeNotifications: boolean = true;

    @AutoMap(() => String)
    @Column({
        name: 'notification_frequency',
        type: 'enum',
        enum: NotificationFrequency,
        default: NotificationFrequency.INSTANT,
    })
    notificationFrequency: NotificationFrequency;

    @AutoMap(() => String)
    @Column({
        name: 'notification_method',
        type: 'enum',
        enum: NotificationMethod,
        default: NotificationMethod.NOT_SPECIFIED,
    })
    notificationMethod: NotificationMethod;

    @Column({name: 'email', type: 'varchar'})
    email: string;

    @ManyToOne(() => User, {nullable: false})
    @JoinColumn({name: 'user_id'})
    user: User;
}
