function optimalFreelancing(jobs) {
  const days = Array(7).fill(undefined);
  jobs = jobs.sort((a, b) => {
    return b.payment - a.payment;
  });
  jobs.forEach((job) => {
    let rightIndx = job.deadline > days.length ? 6 : job.deadline - 1;

    if (!days[rightIndx]) {
      days[rightIndx] = job.payment;
    } else {
      for (let i = rightIndx - 1; i >= 0; i--) {
        if (!days[i]) {
          days[i] = job.payment;
        }
      }
    }
  });
  return days
    .filter((el) => el)
    .reduce((accum, currentValue) => accum + currentValue, 0);
}

function optimalFreelancing2(jobs) {
  const MAX_LENGTH_OF_DAYS_ARRAY = 7;
  const days = Array(MAX_LENGTH_OF_DAYS_ARRAY).fill(undefined);
  jobs = jobs.sort((a, b) => {
    return b.payment - a.payment;
  });

  let profit = 0;
  jobs.forEach((job) => {
    let rightIndx = Math.min(job.deadline, MAX_LENGTH_OF_DAYS_ARRAY) - 1;
    for (let i = rightIndx; i >= 0; i--) {
      if (!days[i]) {
        days[i] = job.payment;
        profit += job.payment;
        break;
      }
    }
  });
  return profit;
}

// optimalFreelancing2([
//   {
//     deadline: 2,
//     payment: 1,
//   },
//   {
//     deadline: 2,
//     payment: 2,
//   },
//   {
//     deadline: 2,
//     payment: 3,
//   },
//   {
//     deadline: 2,
//     payment: 4,
//   },
//   {
//     deadline: 2,
//     payment: 5,
//   },
//   {
//     deadline: 2,
//     payment: 6, // and this one
//   },
//   {
//     deadline: 2,
//     payment: 7, //so this one
//   },
// ]);
// 13

// optimalFreelancing([
//   {
//     deadline: 1,
//     payment: 1,
//   },
//   {
//     deadline: 2,
//     payment: 1,
//   },
//   {
//     deadline: 3,
//     payment: 1,
//   },
//   {
//     deadline: 4,
//     payment: 1,
//   },
//   {
//     deadline: 5,
//     payment: 1,
//   },
//   {
//     deadline: 6,
//     payment: 1,
//   },
//   {
//     deadline: 7,
//     payment: 1,
//   },
//   {
//     deadline: 8,
//     payment: 1,
//   },
//   {
//     deadline: 9,
//     payment: 1,
//   },
//   {
//     deadline: 10,
//     payment: 1,
//   },
// ]);

// optimalFreelancing([
//   {
//     deadline: 2,
//     payment: 1,
//   },
//   {
//     deadline: 2,
//     payment: 2,
//   },
//   {
//     deadline: 2,
//     payment: 3,
//   },
//   {
//     deadline: 2,
//     payment: 4,
//   },
//   {
//     deadline: 2,
//     payment: 5,
//   },
//   {
//     deadline: 2,
//     payment: 6,
//   },
//   {
//     deadline: 2,
//     payment: 7,
//   },
// ]);
