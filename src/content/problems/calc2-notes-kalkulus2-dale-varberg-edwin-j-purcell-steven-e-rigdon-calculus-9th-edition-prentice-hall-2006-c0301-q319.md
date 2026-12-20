---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q319"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.2, Problem Set 6.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps62"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 345)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 7-14, show that $f$ has an inverse by showing that it is strictly monotonic (see Example 1).

$$f(x) = \int_0^x \sqrt{t^4 + t^2 + 10}\,dt$$

## Hint

Use the Fundamental Theorem of Calculus to differentiate the integral, then check the sign of the integrand.

## Solution

By the Fundamental Theorem of Calculus,
$$f'(x) = \sqrt{x^4 + x^2 + 10}.$$
The expression under the root satisfies $x^4 + x^2 + 10 \ge 10$, so $f'(x) \ge \sqrt{10} > 0$ for every $x$.

Hence $f$ is strictly increasing on $(-\infty, \infty)$. A strictly monotonic function is one-to-one, so $f$ has an inverse.

$$\boxed{f'(x) \ge \sqrt{10} > 0, \text{ so } f \text{ is strictly increasing and invertible.}}$$
