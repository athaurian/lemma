---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q386"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps103"
question_number: 65
question_label: "10.3 Exercise 65"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: "null"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 538)"
rubric_files: []
has_diagram: false
---

## Problem

Let $Ax^2 + Bxy + Cy^2 = 1$ be transformed into $au^2 + cv^2 = 1$ by a rotation of axes, and suppose that $\Delta = 4AC - B^2 \neq 0$. Use Problems 62 and 63 to show that

(a) $1/ac = 4/\Delta$.

(b) $1/a + 1/c = 4(A + C)/\Delta$.

(c) $1/a$ and $1/c$ are the two values of

$$\frac{2}{\Delta}\left(A + C \pm \sqrt{(A-C)^2 + B^2}\right).$$

## Hint

In the rotated equation $b = 0$, so Problem 63 reads $-4ac = B^2 - 4AC$.

## Solution

(a) Since $b = 0$, Problem 63 gives

$$-4ac = B^2 - 4AC, \qquad 4ac = 4AC - B^2 = \Delta, \qquad \frac{1}{ac} = \frac{4}{\Delta}.$$

(b) By Problem 62, $a + c = A + C$. Then

$$\frac{1}{a} + \frac{1}{c} = \frac{a+c}{ac} = \frac{A+C}{\Delta/4} = \frac{4(A+C)}{\Delta}.$$

(c) The numbers $\frac{1}{a}$ and $\frac{1}{c}$ are the roots of

$$t^2 - \left(\frac{1}{a} + \frac{1}{c}\right)t + \frac{1}{ac} = 0, \qquad t^2 - \frac{4(A+C)}{\Delta}t + \frac{4}{\Delta} = 0.$$

By the quadratic formula,

$$t = \frac{\frac{4(A+C)}{\Delta} \pm \sqrt{\frac{16(A+C)^2}{\Delta^2} - \frac{16}{\Delta}}}{2} = \frac{2}{\Delta}\left(A + C \pm \sqrt{(A+C)^2 - \Delta}\right).$$

Finally,

$$(A+C)^2 - \Delta = A^2 + 2AC + C^2 - 4AC + B^2 = (A-C)^2 + B^2.$$
