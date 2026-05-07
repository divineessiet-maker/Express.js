const workingHours = (req, res, next) => {
  const date = new Date();

  const day = date.getDay();
  const hour = date.getHours();

  const isWeekDay = day >= 1 && day <= 5;
  const isWorkingHour = hour >= 9 && hour < 17;

  if (isWeekDay && isWorkingHour) {
    next();
  } else {
    res.send(`
      <h1>Website unavailable</h1>
      <p>The application is available only from Monday to Friday, 9AM to 5PM.</p>
    `);
  }
};

module.exports = workingHours;