# Бэкенд "Booking"
**Выполненная работа:** разработка прототипа API для бронирования мест (NestJS, PostgreSQL)

**Запуск:**
* `npm i`
* `npm run start`

В каталоге db_init - пример наполнения БД

### API:

#### Бронирование:
`POST /api/bookings/reserve`  
{  
&nbsp;&nbsp;"event_id": 1,  
&nbsp;&nbsp;"user_id": "user123"  
}

Ответ:

{  
&nbsp;&nbsp;"id": 11,  
&nbsp;&nbsp;"eventId": 1,  
&nbsp;&nbsp;"userId": "user123",  
&nbsp;&nbsp;"createdAt": "2025-10-16T06:02:07.285Z"  
}

Ответ:

{  
&nbsp;&nbsp;"message": "Участник user123 уже забронирован",  
&nbsp;&nbsp;"error": "Bad Request",  
&nbsp;&nbsp;"statusCode": 400  
}
