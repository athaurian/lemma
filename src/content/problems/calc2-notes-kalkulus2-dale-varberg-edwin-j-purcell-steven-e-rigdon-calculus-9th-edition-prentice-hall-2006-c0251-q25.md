---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q25"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 61
question_label: "4.3 Exercise 61"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q25.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 243)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The velocity of an object is $v(t) = 2 - |t - 2|$. Assuming that the object is at the origin at time $0$, find a formula for its position at time $t$. (*Hint:* You will have to consider separately the intervals $0 \le t \le 2$, and $t > 2$.) When, if ever, does the object return to the origin?

## Hint

Remove the absolute value on each interval: $|t - 2| = 2 - t$ for $t \le 2$ and $t - 2$ for $t \ge 2$, then integrate $v$ from $0$ to $t$.

## Solution

The position is $s(t) = \int_0^t v(u)\,du$, with $s(0) = 0$.

**For $0 \le t \le 2$:** $|t - 2| = 2 - t$, so $v(t) = t$ and
$$s(t) = \int_0^t u\,du = \frac{t^2}{2}.$$
In particular $s(2) = 2$.

**For $t > 2$:** $|t - 2| = t - 2$, so $v(t) = 4 - t$ and
$$s(t) = 2 + \int_2^t (4 - u)\,du = 2 + \left[4u - \frac{u^2}{2}\right]_2^t = 4t - \frac{t^2}{2} - 4.$$
Hence
$$s(t) = \begin{cases} \dfrac{t^2}{2}, & 0 \le t \le 2, \\[2mm] 4t - \dfrac{t^2}{2} - 4, & t \ge 2. \end{cases}$$

**Return to the origin:** on $0 \le t \le 2$, $s = t^2/2$ vanishes only at $t = 0$. For $t > 2$ solve
$$4t - \frac{t^2}{2} - 4 = 0 \iff t^2 - 8t + 8 = 0 \iff t = 4 \pm 2\sqrt{2}.$$
The root $4 - 2\sqrt2 \approx 1.17$ is not in this interval, so the object returns to the origin at
$$\boxed{t = 4 + 2\sqrt2 \approx 6.83}.$$
