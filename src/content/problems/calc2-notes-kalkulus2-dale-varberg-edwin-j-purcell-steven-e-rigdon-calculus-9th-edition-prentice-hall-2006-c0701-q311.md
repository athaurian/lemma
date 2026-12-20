---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q311"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 10
question_label: "14.2 Exercise 10"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q311.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 750)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-16, evaluate each line integral.

$$\int_C y^3\,dx + x^3\,dy; \quad C \text{ is the curve } x = 2t,\ y = t^2 - 3,\ -2 \le t \le 1.$$

## Hint

Substitute $x$, $y$, $dx = 2\,dt$, $dy = 2t\,dt$ and expand before integrating.

## Solution

With $x = 2t$, $y = t^2-3$, $dx = 2\,dt$, $dy = 2t\,dt$,
$$\int_C y^3\,dx + x^3\,dy = \int_{-2}^{1}\left[2(t^2-3)^3 + 8t^3\cdot 2t\right]dt.$$
Now $(t^2-3)^3 = t^6 - 9t^4 + 27t^2 - 27$, so the integrand is
$$2t^6 - 18t^4 + 54t^2 - 54 + 16t^4 = 2t^6 - 2t^4 + 54t^2 - 54.$$
Hence
$$\left[\frac{2t^7}{7} - \frac{2t^5}{5} + 18t^3 - 54t\right]_{-2}^{1} = \left(\frac{2}{7} - \frac{2}{5} - 36\right) - \left(-\frac{256}{7} + \frac{64}{5} - 36\right) = \frac{258}{7} - \frac{66}{5} = \frac{828}{35}.$$
