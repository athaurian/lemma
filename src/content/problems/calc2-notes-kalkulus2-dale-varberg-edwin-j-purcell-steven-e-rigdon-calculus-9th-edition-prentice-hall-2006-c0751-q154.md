---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q154"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ch14-review-sample-test"
question_number: 5
question_label: "Sample Test Problem 5"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q154.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 783)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate:
(a) $\int_C (1 - y^2)\,ds$; $C$ is the quarter circle from $(0, -1)$ to $(1, 0)$, centered at the origin.
(b) $\int_C xy\,dx + z\cos x\,dy + z\,dz$; $C$ is the curve $x = t$, $y = \cos t$, $z = \sin t$, $0 \le t \le \pi/2$.

## Hint

For (a) use $x = \cos\theta$, $y = \sin\theta$ on the unit circle. For (b) substitute the parametrization and integrate term by term.

## Solution

(a) On the unit circle $x = \cos\theta$, $y = \sin\theta$, $ds = d\theta$ with $-\pi/2 \le \theta \le 0$. Then
$$\int_C (1 - y^2)\,ds = \int_{-\pi/2}^0 \cos^2\theta\,d\theta = \frac{\pi}{4}.$$

(b) With $x = t$, $y = \cos t$, $z = \sin t$,
$$xy\,dx + z\cos x\,dy + z\,dz = \left(t\cos t - \sin^2 t\cos t + \sin t\cos t\right)dt.$$
Now $\int_0^{\pi/2} t\cos t\,dt = \frac{\pi}{2} - 1$, $\int_0^{\pi/2}\sin^2 t\cos t\,dt = \frac{1}{3}$, and $\int_0^{\pi/2}\sin t\cos t\,dt = \frac{1}{2}$. Hence
$$\int_C = \frac{\pi}{2} - 1 - \frac{1}{3} + \frac{1}{2} = \frac{\pi}{2} - \frac{5}{6}.$$
