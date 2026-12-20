---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q193"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.8, Chapter Review (Concepts Test)"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ch05-ct"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: "true"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 331)"
rubric_files: []
has_diagram: false
---

## Problem

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

If the density of a wire is proportional to the square of the distance from its midpoint, then its center of mass is at the midpoint.

## Hint

The density is symmetric about the midpoint, so pieces at equal distances on either side balance.

## Solution

Put the midpoint at the origin, so the wire occupies $[-L, L]$ and its density is $\delta(x) = kx^2$, an even function. Then

$$\bar{x} = \frac{\int_{-L}^{L} x \delta(x)\, dx}{\int_{-L}^{L} \delta(x)\, dx} = \frac{k\int_{-L}^{L} x^3\, dx}{k\int_{-L}^{L} x^2\, dx} = \frac{0}{2kL^3/3} = 0.$$

The numerator equals zero because $x^3$ is odd and the interval is symmetric about the origin. The center of mass is the midpoint.

$$\boxed{\text{True}}$$
