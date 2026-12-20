---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q207"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.8, Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ch05-st"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q207.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 332)"
rubric_files: []
has_diagram: false
---

## Problem

The natural length of a certain spring is 16 inches, and a force of 8 pounds is required to keep it stretched 8 inches. Find the work done in each case.

(a) Stretching it from a length of 18 inches to a length of 24 inches.

(b) Compressing it from its natural length to a length of 12 inches.

## Hint

Find the spring constant from Hooke's law, then integrate the force over each displacement interval.

## Solution

By Hooke's law $F = kx$, where $x$ is the displacement from the natural length. A force of 8 pounds at $x = 8$ inches gives $k = 1$ lb/in.

(a) The lengths 18 and 24 inches correspond to stretches $x = 2$ and $x = 8$ inches:

$$W_a = \int_2^8 x\, dx = \left[\frac{x^2}{2}\right]_2^8 = 32 - 2 = 30 \text{ in-lb}.$$

(b) Compressing to 12 inches means $x$ goes from 0 to 4 inches:

$$W_b = \int_0^4 x\, dx = \left[\frac{x^2}{2}\right]_0^4 = 8 \text{ in-lb}.$$

$$\boxed{W_a = 30 \text{ in-lb} = 2.5 \text{ ft-lb}, \qquad W_b = 8 \text{ in-lb} = \frac{2}{3} \text{ ft-lb}}$$
