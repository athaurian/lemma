---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q003"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 50
question_label: "7.2 Exercise 50"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q003.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 401)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 49-54, use integration by parts to derive the given formula.*

$$\int \cos 5x \sin 7x \, dx = -\frac{7}{24}\cos 5x \cos 7x - \frac{5}{24}\sin 5x \sin 7x + C$$

## Hint

Apply integration by parts twice. Each time the remaining integral is again $\int \cos 5x \sin 7x \, dx$, so solve for it.

## Solution

Let $I = \int \cos 5x \sin 7x \, dx$. Take $u = \cos 5x$, $dv = \sin 7x \, dx$, so $du = -5\sin 5x \, dx$ and $v = -\frac{1}{7}\cos 7x$:

$$I = -\frac{1}{7}\cos 5x \cos 7x - \frac{5}{7}\int \sin 5x \cos 7x \, dx.$$

For $K = \int \sin 5x \cos 7x \, dx$ take $u = \sin 5x$, $dv = \cos 7x \, dx$, so $du = 5\cos 5x \, dx$ and $v = \frac{1}{7}\sin 7x$:

$$K = \frac{1}{7}\sin 5x \sin 7x - \frac{5}{7}\int \cos 5x \sin 7x \, dx = \frac{1}{7}\sin 5x \sin 7x - \frac{5}{7}I.$$

Therefore

$$I = -\frac{1}{7}\cos 5x \cos 7x - \frac{5}{7}\left(\frac{1}{7}\sin 5x \sin 7x - \frac{5}{7}I\right) = -\frac{1}{7}\cos 5x \cos 7x - \frac{5}{49}\sin 5x \sin 7x + \frac{25}{49}I.$$

So $\frac{24}{49}I = -\frac{1}{7}\cos 5x \cos 7x - \frac{5}{49}\sin 5x \sin 7x$, and multiplying by $\frac{49}{24}$,

$$I = \boxed{-\frac{7}{24}\cos 5x \cos 7x - \frac{5}{24}\sin 5x \sin 7x + C}.$$

