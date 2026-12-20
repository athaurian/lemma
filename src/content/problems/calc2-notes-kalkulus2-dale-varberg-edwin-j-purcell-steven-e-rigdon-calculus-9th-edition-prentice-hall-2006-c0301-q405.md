---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q405"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.3, Problem Set 6.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps63"
question_number: 52
question_label: "52"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q405.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 350)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The book prints a C (calculator) badge next to the number."
---

## Problem

If customers arrive at a check-out counter at the average rate of $k$ per minute, then (see books on probability theory) the probability that exactly $n$ customers will arrive in a period of $x$ minutes is given by the formula

$$P_n(x) = \frac{(kx)^n e^{-kx}}{n!}, \quad n = 0, 1, 2, \ldots$$

Find the probability that exactly 8 customers will arrive during a 30-minute period if the average arrival rate for this check-out counter is 1 customer every 4 minutes.

## Hint

Convert the arrival rate to customers per minute, then substitute $k$, $x = 30$ and $n = 8$.

## Solution

One customer every 4 minutes means $k = \frac{1}{4}$ customer per minute. With $x = 30$ and $n = 8$,
$$kx = \frac{30}{4} = 7.5,$$
so
$$P_8(30) = \frac{7.5^8 e^{-7.5}}{8!} \approx \frac{(10011291.5)(0.000553084)}{40320} \approx 0.1373.$$
The probability is about $13.73\%$.

$$\boxed{P_8(30) = \frac{7.5^8 e^{-7.5}}{8!} \approx 0.1373}$$

