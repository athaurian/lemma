---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q105"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps107"
question_number: 13
question_label: "10.7 Exercise 13"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q105.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 560)"
rubric_files: []
has_diagram: false
---

## Problem

13. Sketch the limaçon $r = 2 - 3\cos\theta$, and find the area of the region inside its large loop.

## Hint

The large loop is traced where $r \ge 0$. Use the total area of the limaçon minus the small loop.

## Solution

The small loop is traced where $2 - 3\cos\theta \le 0$, that is, for $-\theta_0 \le \theta \le \theta_0$ with $\theta_0 = \arccos(2/3)$. Its area is

$$A_{\text{small}} = \frac{1}{2}\int_{-\theta_0}^{\theta_0}(2 - 3\cos\theta)^2\,d\theta = \frac{17}{2}\theta_0 - 3\sqrt5.$$

The whole limaçon has area $\frac{1}{2}\int_0^{2\pi}(2 - 3\cos\theta)^2\,d\theta = \frac{17\pi}{2}$, so the large loop has area

$$A_{\text{large}} = \frac{17\pi}{2} - \left(\frac{17}{2}\theta_0 - 3\sqrt5\right) = \frac{17}{2}\arccos\left(-\frac{2}{3}\right) + 3\sqrt5 \approx 26.262.$$