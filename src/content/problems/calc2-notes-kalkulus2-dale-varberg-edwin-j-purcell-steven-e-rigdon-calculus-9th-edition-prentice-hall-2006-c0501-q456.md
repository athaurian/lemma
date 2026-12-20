---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q456"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 66
question_label: "10.4 Exercise 66"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q456.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 545)"
rubric_files: []
has_diagram: false
---

## Problem

66. Consider the ellipse $x^2/a^2 + y^2/b^2 = 1$.
(a) Show that its perimeter is
$$P = 4a\int_0^{\pi/2}\sqrt{1 - e^2\cos^2 t}\,dt,$$
where $e$ is the eccentricity.
(b) The integral in part (a) is called an elliptic integral. It has been studied at great length, and it is known that the integrand does not have an elementary antiderivative, so we must turn to approximate methods to evaluate $P$. Do so when $a = 1$ and $e = \frac{1}{4}$ using the Parabolic Rule with $n = 4$. (Your answer should be near $2\pi$. Why?)
(c) Repeat part (b) using $n = 20$.

## Hint

Parametrize the ellipse by $x = a\cos t$, $y = b\sin t$, and use $b^2 = a^2(1 - e^2)$. For the numerical parts apply Simpson's rule to $f(t) = \sqrt{1 - \frac{1}{16}\cos^2 t}$ on $\left[0, \frac{\pi}{2}\right]$.

## Solution

(a) With $x = a\cos t$, $y = b\sin t$, $0 \le t \le 2\pi$,
$$P = \int_0^{2\pi}\sqrt{a^2\sin^2 t + b^2\cos^2 t}\,dt.$$
The integrand has period $\pi$ and is even, so $P = 4\int_0^{\pi/2}\sqrt{a^2\sin^2 t + b^2\cos^2 t}\,dt$. Since $b^2 = a^2(1 - e^2)$,
$$a^2\sin^2 t + b^2\cos^2 t = a^2\left(1 - \cos^2 t\right) + a^2(1 - e^2)\cos^2 t = a^2\left(1 - e^2\cos^2 t\right),$$
which gives
$$P = 4a\int_0^{\pi/2}\sqrt{1 - e^2\cos^2 t}\,dt.$$

(b) With $a = 1$ and $e = \frac{1}{4}$, the integrand is $f(t) = \sqrt{1 - \frac{1}{16}\cos^2 t}$ on $\left[0, \frac{\pi}{2}\right]$. For $n = 4$ the step is $h = \frac{\pi}{8}$ and the nodes are $0, \frac{\pi}{8}, \frac{\pi}{4}, \frac{3\pi}{8}, \frac{\pi}{2}$, where
$$f \approx 0.96825,\ 0.97296,\ 0.98425,\ 0.99541,\ 1.$$
The Parabolic Rule gives
$$\int_0^{\pi/2} f(t)\,dt \approx \frac{\pi}{24}\left[0.96825 + 4(0.97296) + 2(0.98425) + 4(0.99541) + 1\right] \approx 1.54596,$$
so
$$P \approx 4(1.54596) \approx 6.1838.$$
This is near $2\pi \approx 6.2832$ because $e = \frac{1}{4}$ is small: the ellipse is nearly the unit circle, whose perimeter is $2\pi$. More precisely $P \approx 2\pi\left(1 - \frac{e^2}{4}\right) \approx 2\pi(0.9844)$.

(c) With $n = 20$ and $h = \frac{\pi}{40}$, the same computation gives
$$\int_0^{\pi/2} f(t)\,dt \approx 1.545957256, \qquad P \approx 6.183829.$$
The two approximations agree to seven digits, which is expected because the integrand is very smooth.
