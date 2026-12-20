---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q04"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 4
question_label: "13.4 Exercise 4"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q04.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 703)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-6, evaluate the iterated integrals.

$$\int_0^{\pi}\int_0^{1-\cos\theta} r\sin\theta\,dr\,d\theta$$

## Hint

After the inner integration use $u=1-\cos\theta$.

## Solution

$$\int_0^{\pi}\int_0^{1-\cos\theta} r\sin\theta\,dr\,d\theta = \frac{1}{2}\int_0^{\pi}(1-\cos\theta)^2\sin\theta\,d\theta$$ With $u=1-\cos\theta$, $du=\sin\theta\,d\theta$ and $u$ running from $0$ to $2$, $$= \frac{1}{2}\int_0^{2}u^2\,du = \frac{1}{2}\cdot\frac{8}{3} = \boxed{\frac{4}{3}}$$
