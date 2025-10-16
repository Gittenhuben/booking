create database prac
    with owner prac;

create table public.events
(
    id          serial primary key,
    name        varchar,
    total_seats int
);

alter table public.events
    owner to prac;

create table public.bookings
(
    id          serial primary key,
    event_id    int references public.events(id),
    user_id     varchar,
    created_at  timestamp
);

alter table public.bookings
    owner to prac;

create index idx_bookings_user on public.bookings (user_id);
create index idx_bookings_event_user on public.bookings (event_id, user_id);
