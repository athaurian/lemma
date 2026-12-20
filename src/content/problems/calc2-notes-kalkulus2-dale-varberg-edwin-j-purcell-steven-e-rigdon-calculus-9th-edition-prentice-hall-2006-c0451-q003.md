---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q003"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 38
question_label: "8.3 Exercise 38"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q003.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 451)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Consider an infinitely long wire coinciding with the positive $x$-axis and having mass density $\delta(x) = (1+x^2)^{-1}$, $0 \le x < \infty$.

(a) Calculate the total mass of the wire.

(b) Show that this wire does not have a center of mass.

## Hint

Integrate the density for the mass, then test the first moment integral.

## Solution

(a) The mass is

$$m = \int_0^{\infty} \frac{dx}{1+x^2} = \lim_{b\to\infty} \arctan b = \frac{\pi}{2}.$$

(b) The center of mass would be $\bar x = M/m$ with first moment

$$M = \int_0^{\infty} \frac{x}{1+x^2}\,dx = \lim_{b\to\infty} \frac{1}{2}\ln(1+b^2) = \infty.$$

Since the first moment is infinite while the mass is finite, the wire has no (finite) center of mass.
