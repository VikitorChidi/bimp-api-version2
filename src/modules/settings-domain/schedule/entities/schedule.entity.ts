import {Column, Entity} from "typeorm";
import {ScopeEntity} from "@common/scope.entity";

@Entity({name: 'schedules'})
export class Schedule extends ScopeEntity {
    @Column({name: 'title', type: 'varchar'})
    title: string;

    @Column({name: 'date', type: 'timestamp'})
    date: Date;

    @Column({name: 'end_date', type: 'timestamp'})
    endDate: Date;

    @Column({name: 'duration', type: 'int'})
    duration: number; // Duration in minutes

    @Column({name: 'time', type: 'varchar'})
    time: string;

    @Column({name: 'reminder_date', type: 'timestamp'})
    reminderDate: Date;

    @Column({name: 'reminder_time', type: 'varchar'})
    reminderTime: string;

    @Column({name: 'description', type: 'text'})
    description: string;
}
