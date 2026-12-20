---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q294"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.1, Problem Set 6.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps61"
question_number: 48
question_label: "48"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q294.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 340)"
rubric_files: []
has_diagram: false
---
## Problem

A famous theorem (the Prime Number Theorem) says that the number of primes less than $n$ for large $n$ is approximately $n/(\ln n)$. About how many primes are there less than $1{,}000{,}000$?

## Hint

Evaluate $n/\ln n$ at $n = 10^6$, using $\ln 10^6 = 6\ln 10$.

## Solution

With $n = 10^6$,
$$\ln n = 6\ln 10 \approx 6(2.302585) = 13.81551,$$
so
$$\frac{n}{\ln n} = \frac{10^6}{13.81551} \approx 72{,}382.$$

Thus there are about $72$ thousand primes below one million. (The exact count is $78{,}498$, so the theorem's estimate is a good but not perfect approximation at this size.)

$$\boxed{\frac{10^6}{\ln 10^6} = \frac{10^6}{6\ln 10} \approx 72{,}382}$$
