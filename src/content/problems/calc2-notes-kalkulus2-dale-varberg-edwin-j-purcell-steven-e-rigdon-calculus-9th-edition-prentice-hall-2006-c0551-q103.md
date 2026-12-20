---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q103"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps107"
question_number: 11
question_label: "10.7 Exercise 11"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q103.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 560)"
rubric_files: []
has_diagram: false
---

## Problem

11. Sketch the limaçon $r = 3 - 4\sin\theta$, and find the area of the region inside its small loop.

## Hint

The small loop is traced where $r \le 0$, that is, for $\alpha \le \theta \le \pi - \alpha$ with $\alpha = \arcsin(3/4)$.

## Solution

The limaçon has an inner loop because $|3| < |4|$. The loop is traced where $3 - 4\sin\theta \le 0$, that is, on $[\alpha, \pi - \alpha]$ with $\alpha = \arcsin(3/4)$. Its area is

$$A = \frac{1}{2}\int_\alpha^{\pi-\alpha}(3 - 4\sin\theta)^2\,d\theta = \frac{1}{2}\Big[17\theta + 24\cos\theta - 4\sin 2\theta\Big]_\alpha^{\pi-\alpha}.$$

With $\sin\alpha = 3/4$, $\cos\alpha = \sqrt7/4$, and $\sin 2\alpha = 3\sqrt7/8$, this simplifies to

$$A = \frac{1}{2}\left(17\pi - 34\arcsin\frac{3}{4} - 9\sqrt7\right) \approx 0.381.$$