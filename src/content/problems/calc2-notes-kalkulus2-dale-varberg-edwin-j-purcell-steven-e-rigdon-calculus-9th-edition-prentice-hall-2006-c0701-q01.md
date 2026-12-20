---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q01"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 1
question_label: "13.4 Exercise 1"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q01.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 703)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-6, evaluate the iterated integrals.

$$\int_0^{\pi/2}\int_0^{\cos\theta} r^2\sin\theta\,dr\,d\theta$$

## Hint

Integrate in $r$ first, then substitute $u=\cos\theta$.

## Solution

$$\int_0^{\pi/2}\int_0^{\cos\theta} r^2\sin\theta\,dr\,d\theta = \int_0^{\pi/2}\sin\theta\left[\frac{r^3}{3}\right]_0^{\cos\theta}d\theta = \frac{1}{3}\int_0^{\pi/2}\cos^3\theta\sin\theta\,d\theta$$ With $u=\cos\theta$, $du=-\sin\theta\,d\theta$, $$= \frac{1}{3}\int_0^{1}u^3\,du = \frac{1}{3}\cdot\frac{1}{4} = \boxed{\frac{1}{12}}$$
