const express = require("express");
const router = express.Router();
const db = require("../db");
const utils = require("../utils");


// ==========================
// CREATE BOOKING
// ==========================
// router.post("/save", (request, response) => {

//   const {
//     name,
//     mobile,
//     timeSlot,
//     scheduleType,
//     otherDate,
//     selectedDates
//   } = request.body;

//   const statement = `
//     INSERT INTO booking
//     (name, mobile, time_slot, schedule_type, other_date)
//     VALUES (?, ?, ?, ?, ?)
//   `;

//   db.query(
//     statement,
//     [name, mobile, timeSlot, scheduleType, otherDate || null],
//     (error, result) => {

//       if (error) {
//         response.send(utils.createResult(error, null));
//       } else {



//         if (selectedDates){ 
          
//         const values = selectedDates.map(date => [bookingId, date]);

//         const scheduleStatement = `
//           INSERT INTO booking_schedule
//           (booking_id, schedule_datetime)
//           VALUES ?
//         `;

//         db.query(
//           scheduleStatement,
//           [values],
//           (error2, result2) => {

//             response.send(
//               utils.createResult(error2, {
//                 bookingId: bookingId,
//                 schedulesInserted: result2?.affectedRows || 0
//               })
//             );

//           }
//         );
//       }
//       }

//     }
//   );

// });


// ==========================
// GET ALL BOOKINGS
// ==========================
router.post("/save", (request, response) => {
  const {
    name,
    mobile,
    timeSlot,
    scheduleType,
    otherDate,
    selectedDates
  } = request.body;

  const statement = `
    INSERT INTO booking 
    (name, mobile, time_slot, schedule_type, other_date) 
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    statement,
    [name, mobile, timeSlot, scheduleType, otherDate || null],
    (error, result) => {
      // 1. Handle initial insertion error
      if (error) {
        return response.send(utils.createResult(error, null));
      }

      const bookingId = result.insertId;

      // 2. Check if selectedDates exists and has items
        // Check if selectedDates is missing OR an empty array
        if (!selectedDates?.length) {
            return response.send(utils.createResult(null, { bookingId }));
        }

      // 3. Handle the bulk insert for schedules
      const values = selectedDates.map(date => [bookingId, date]);
      const scheduleStatement = `
        INSERT INTO booking_schedule 
        (booking_id, schedule_datetime) 
        VALUES ?
      `;

      db.query(scheduleStatement, [values], (error2, result2) => {
        response.send(
          utils.createResult(error2, {
            bookingId: bookingId,
            schedulesInserted: result2?.affectedRows || 0
          })
        );
      });
    }
  );
});
router.get("/", (request, response) => {

  const statement = `
    SELECT * FROM booking
  `;

  db.query(statement, (error, bookings) => {

    if (error) {
      response.send(utils.createResult(error, null));
    } else {

      const bookingIds = bookings.map(b => b.id);

      if (bookingIds.length === 0) {
        response.send(utils.createResult(null, []));
        return;
      }

      const scheduleStatement = `
        SELECT * FROM booking_schedule
        WHERE booking_id IN (${bookingIds.join(",")})
      `;

      db.query(scheduleStatement, (error2, schedules) => {

        if (!error2) {

          bookings.forEach(booking => {
            booking.selectedDates =
              schedules
                .filter(s => s.booking_id === booking.id)
                .map(s => s.schedule_datetime);
          });

        }

        response.send(utils.createResult(error2, bookings));

      });

    }

  });

});


// ==========================
// GET BOOKING BY ID
// ==========================
router.get("/:id", (request, response) => {

  const { id } = request.params;

  const statement = `
    SELECT * FROM booking WHERE id=?
  `;

  db.query(statement, [id], (error, bookingResult) => {

    if (error || bookingResult.length === 0) {
      response.send(utils.createResult(error, null));
    } else {

      const scheduleStatement = `
        SELECT schedule_datetime
        FROM booking_schedule
        WHERE booking_id=?
      `;

      db.query(scheduleStatement, [id], (error2, schedules) => {

        if (!error2) {
          bookingResult[0].selectedDates =
            schedules.map(s => s.schedule_datetime);
        }

        response.send(utils.createResult(error2, bookingResult[0]));

      });

    }

  });

});


// ==========================
// UPDATE BOOKING
// ==========================
// router.put("/:id", (request, response) => {

//   const { id } = request.params;

//   const {
//     name,
//     mobile,
//     timeSlot,
//     scheduleType,
//     otherDate,
//     selectedDates
//   } = request.body;

//   const updateStatement = `
//     UPDATE booking
//     SET name=?, mobile=?, time_slot=?, schedule_type=?, other_date=?
//     WHERE id=?
//   `;

//   db.query(
//     updateStatement,
//     [name, mobile, timeSlot, scheduleType, otherDate || null, id],
//     (error, result) => {

//       if (error) {
//         response.send(utils.createResult(error, null));
//       } else {

//         db.query(
//           `DELETE FROM booking_schedule WHERE booking_id=?`,
//           [id],
//           () => {

//             const values =
//               selectedDates.map(date => [id, date]);

//             db.query(
//               `
//               INSERT INTO booking_schedule
//               (booking_id, schedule_datetime)
//               VALUES ?
//               `,
//               [values],
//               (error2, result2) => {

//                 response.send(
//                   utils.createResult(error2, {
//                     updatedRows: result.affectedRows
//                   })
//                 );

//               }
//             );

//           }
//         );

//       }

//     }
//   );

// });
router.put("/booking/:id", (req, res) => {

  const bookingId = req.params.id;

  const {
    name,
    mobile,
    otherDate,
    timeSlot,
    selectedDates
  } = req.body;

  // 1️⃣ Update booking
  db.query(
    `UPDATE booking
     SET name=?, mobile=?, other_date=?, time_slot=?
     WHERE id=?`,
    [name, mobile, otherDate, timeSlot, bookingId],
    (err) => {

      if (err) return res.send(err);

      // 2️⃣ Delete old schedule
      db.query(
        `DELETE FROM booking_schedule
         WHERE booking_id=?`,
        [bookingId],
        (err2) => {

          if (err2) return res.send(err2);

          // 3️⃣ Insert new generated dates
          if (selectedDates && selectedDates.length > 0) {

            const values =
              selectedDates.map(date =>
                [bookingId, date]
              );

            db.query(
              `INSERT INTO booking_schedule
               (booking_id, schedule_datetime)
               VALUES ?`,
              [values],
              (err3) => {

                if (err3) return res.send(err3);

                res.send({ status: "success" });
              });

          } else {
            res.send({ status: "success" });
          }

        });

    });

});

router.put("/:id", (req, res) => {

  const { name, mobile, other_date } = req.body;

  const sql = `
    UPDATE booking
    SET
      name = ?,
      mobile = ?,
      other_date = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [name, mobile, other_date, req.params.id],
    (err, result) => {

      res.send({
        status: err ? "error" : "success",
        result
      });

    });

});


router.put("/withoutDate/:id", (req, res) => {

  const { id } = req.params;
  const { name, mobile } = req.body;

  const sql = `
    UPDATE booking
    SET name = ?, mobile = ?
    WHERE id = ?
  `;

  db.query(sql, [name, mobile, id], (err, result) => {

    res.send(utils.createResult(err, result));

  });

});



// ==========================
// DELETE BOOKING
// ==========================
router.delete("/:id", (request, response) => {

  const { id } = request.params;

  const statement = `
    DELETE FROM booking WHERE id=?
  `;

  db.query(statement, [id], (error, result) => {

    response.send(utils.createResult(error, {
      deletedRows: result?.affectedRows || 0
    }));

  });

});

// ====================================
// MATCH DATE + TIME
// ====================================
// router.post("/match-datetime", (request, response) => {

//   const { scheduleDateTime } = request.body;

//   const statement = `
//     SELECT b.name, b.mobile
//     FROM booking_schedule bs
//     INNER JOIN booking b ON bs.booking_id = b.id
//     WHERE bs.schedule_datetime = ?
//   `;

//   db.query(statement, [scheduleDateTime], (error, result) => {

//     response.send(utils.createResult(error, result));

//   });

// });

// ====================================
// MATCH BY FULL DATETIME
// ====================================
// ======================================
// GET NAME, PHONE, TIME USING DATE
// ======================================
router.post("/get-bookings-by-date", (req, res) => {

  const { bookingDate } = req.body;

  const sql = `
    SELECT
      b.name,
      b.mobile,
      TIME(bs.schedule_datetime) AS bookingTime
    FROM booking_schedule bs
    INNER JOIN booking b
      ON bs.booking_id = b.id
    WHERE DATE(bs.schedule_datetime) = ?
    ORDER BY bs.schedule_datetime ASC
  `;

  db.query(sql, [bookingDate], (err, result) => {

    if (err) {
      return res.send({
        status: "error",
        error: err
      });
    }

    res.send({
      status: "success",
      count: result.length,
      data: result
    });

  });

});




module.exports = router;
