---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q927"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 27
question_label: "8.3 Exercise 27"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q927.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 450)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that Newton's law for the force of gravity had the form $-k/x$ rather than $-k/x^2$ (see Example 3). Show that it would then be impossible to send anything out of the earth's gravitational field.

## Hint

Compute the work $\int_R^{\infty} \frac{k}{r}\,dr$ against the force and check whether it converges.

## Solution

Let $R$ be the earth's radius. The work needed to move an object from the surface to distance $b$ against a force of magnitude $k/r$ is

$$W(b) = \int_R^{b} \frac{k}{r}\,dr = k\ln\frac{b}{R}.$$

As $b \to \infty$, $W(b) \to \infty$. Since escaping would require an infinite amount of work, it would indeed be impossible to send anything out of the earth's gravitational field.

By contrast, with the inverse-square law,

$$\int_R^{\infty} \frac{k}{r^2}\,dr = \frac{k}{R},$$

which is finite, so escape is possible.
