---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q455"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 65
question_label: "10.4 Exercise 65"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q455.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 545)"
rubric_files: []
has_diagram: false
---

## Problem

65. If $b = a/3$ in Problem 61, we obtain a hypocycloid of three cusps, called a deltoid, with parametric equations
$$x = \left(\frac{a}{3}\right)(2\cos t + \cos 2t), \qquad y = \left(\frac{a}{3}\right)(2\sin t - \sin 2t)$$
Find the length of the deltoid.

## Hint

Compute the speed and simplify using $\cos 3t = \cos t\cos 2t - \sin t\sin 2t$. One period of the deltoid is $0 \le t \le 2\pi$.

## Solution

Differentiating,
$$x' = \frac{a}{3}\left(-2\sin t - 2\sin 2t\right), \qquad y' = \frac{a}{3}\left(2\cos t - 2\cos 2t\right).$$
Hence
$$x'^2 + y'^2 = \frac{4a^2}{9}\left[(\sin t + \sin 2t)^2 + (\cos t - \cos 2t)^2\right].$$
Expanding,
$$(\sin t + \sin 2t)^2 + (\cos t - \cos 2t)^2 = 2 - 2\left(\cos t\cos 2t - \sin t\sin 2t\right) = 2 - 2\cos 3t,$$
so
$$x'^2 + y'^2 = \frac{8a^2}{9}(1 - \cos 3t) = \frac{16a^2}{9}\sin^2\frac{3t}{2}.$$
The deltoid is traced once for $0 \le t \le 2\pi$, so
$$L = \int_0^{2\pi}\frac{4a}{3}\left|\sin\frac{3t}{2}\right|dt.$$
With $u = \frac{3t}{2}$, $du = \frac{3}{2}dt$,
$$L = \frac{4a}{3}\cdot\frac{2}{3}\int_0^{3\pi}|\sin u|\,du = \frac{8a}{9}\cdot 6 = \frac{16a}{3},$$
since $\int_0^{3\pi}|\sin u|\,du = 3\int_0^{\pi}\sin u\,du = 6$.
