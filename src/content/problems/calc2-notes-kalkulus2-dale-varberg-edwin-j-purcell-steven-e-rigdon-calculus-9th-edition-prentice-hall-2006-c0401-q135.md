---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q135"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 35
question_label: "7.3 Exercise 35"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q135.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 408)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the result of Problem 34 to obtain the famous formula of François Viète (1540-1603):
$$\frac{2}{\pi} = \frac{\sqrt{2}}{2}\cdot\frac{\sqrt{2+\sqrt{2}}}{2}\cdot\frac{\sqrt{2+\sqrt{2+\sqrt{2}}}}{2}\cdots$$

## Hint

Put $x = \pi/2$ in the limit of Problem 34 and use the half-angle identity $\cos\dfrac{\theta}{2} = \dfrac{\sqrt{2+2\cos\theta}}{2}$.

## Solution

Put $x = \pi/2$ in Problem 34:

$$\frac{2}{\pi} = \frac{\sin(\pi/2)}{\pi/2} = \prod_{j=1}^{\infty}\cos\frac{\pi}{2^{j+1}}.$$

Now $\cos\dfrac{\pi}{4} = \dfrac{\sqrt{2}}{2}$, and the half-angle identity $\cos\dfrac{\theta}{2} = \dfrac{\sqrt{2+2\cos\theta}}{2}$ gives, successively,

$$\cos\frac{\pi}{8} = \frac{\sqrt{2+\sqrt{2}}}{2}, \qquad \cos\frac{\pi}{16} = \frac{\sqrt{2+\sqrt{2+\sqrt{2}}}}{2}, \qquad \dots$$

$$\boxed{\frac{2}{\pi} = \frac{\sqrt{2}}{2}\cdot\frac{\sqrt{2+\sqrt{2}}}{2}\cdot\frac{\sqrt{2+\sqrt{2+\sqrt{2}}}}{2}\cdots}$$
