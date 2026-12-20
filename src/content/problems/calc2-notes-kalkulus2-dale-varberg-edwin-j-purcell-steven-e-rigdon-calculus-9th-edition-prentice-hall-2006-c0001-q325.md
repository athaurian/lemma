---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q325"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.5"
paper_slug: "varberg-calculus-9e-ps05"
question_number: 46
question_label: "46"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q325.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 43)"
rubric_files: []
has_diagram: false
---

## Problem

Follow the instructions in Problem 45 for $f(x) = (\sin^{2}x - 3\tan x)/\cos x$.

## Hint

Use radian mode and substitute carefully. The function is undefined where $\cos x = 0$, for example at $x = \pm\frac{\pi}{2}$, which are not in the table's integer inputs.

## Solution

(a) $f(1.38) = \frac{\sin^{2}(1.38) - 3\tan(1.38)}{\cos(1.38)} \approx -76.8204$
and $f(4.12) = \frac{\sin^{2}(4.12) - 3\tan(4.12)}{\cos(4.12)} \approx 6.7508$.

(b) Table for $x = -4, -3, \ldots, 3, 4$ (radians), rounded to four decimals:

| $x$ | $f(x)$ | $x$ | $f(x)$ |
| --- | --- | --- | --- |
| $-4$ | $-6.1902$ | $1$ | $-7.3369$ |
| $-3$ | $0.4118$ | $2$ | $-17.7388$ |
| $-2$ | $13.7651$ | $3$ | $-0.4521$ |
| $-1$ | $9.9579$ | $4$ | $4.4378$ |
| $0$ | $0.0000$ |  |  |

Note that $f$ is undefined at $x = \pm\frac{\pi}{2} \approx \pm 1.5708$ (a zero of $\cos x$), which lies between table entries but is not one of them.
