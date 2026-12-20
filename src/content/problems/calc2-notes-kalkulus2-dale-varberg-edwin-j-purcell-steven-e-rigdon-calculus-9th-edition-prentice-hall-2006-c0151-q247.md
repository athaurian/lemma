---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q247
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 53
question_label: '53'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 170 / book p. 161)
has_diagram: false
---

## Problem

Coffee is poured into the cup shown in Figure 20 at the rate of 2 cubic inches per second. The top diameter is 3.5 inches, the bottom diameter is 3 inches, and the height of the cup is 5 inches. This cup holds about 23 fluid ounces. Determine the height $h$ of the coffee as a function of time $t$, and sketch the graph of $h(t)$ from time $t = 0$ until the time that the cup is full.

## Hint

The cup is a frustum: at height $h$ its radius is $r(h) = 1.5 + h/20$. Use $V = \frac{\pi h}{3}\left(b^2 + br + r^2\right)$ and $dV/dt = 2$.

## Solution

The cup is a frustum of a cone with bottom radius $1.5$ in and top radius $1.75$ in over a height of $5$ in, so at height $h$ the radius is

$$r(h) = 1.5 + \frac{0.25}{5}h = 1.5 + \frac{h}{20}.$$

The volume of coffee when the level is $h$ is the frustum volume with radii $1.5$ and $r(h)$:

$$V(h) = \frac{\pi h}{3}\left(1.5^2 + 1.5\,r(h) + r(h)^2\right).$$

Expanding, with $r = 1.5 + h/20$:

$$1.5^2 + 1.5 r + r^2 = 2.25 + 2.25 + 0.075h + 2.25 + 0.15h + \frac{h^2}{400} = 6.75 + 0.225h + \frac{h^2}{400}.$$

Since coffee enters at $2$ cubic inches per second, $V(h) = 2t$, so $h$ is determined implicitly by

$$\boxed{\frac{\pi h}{3}\left(6.75 + 0.225h + \frac{h^2}{400}\right) = 2t, \qquad 0 \le t \le t_{\text{full}}}.$$

Equivalently, $t(h) = \dfrac{\pi}{6}\left(6.75h + 0.225h^2 + 0.0025h^3\right)$, and the cup is full at

$$t_{\text{full}} = t(5) = \frac{\pi}{6}(33.75 + 5.625 + 0.3125) \approx 20.8 \text{ s}.$$

Check on the given capacity: $V(5) = \frac{5\pi}{3}(7.9375) \approx 41.6$ cubic inches, and $23$ fluid ounces $\approx 23 \times 1.805 \approx 41.5$ cubic inches. Good agreement.

For the slope, differentiate $V(h) = 2t$ with $V'(h) = \pi r(h)^2$ (the cross-sectional area):

$$\frac{dh}{dt} = \frac{2}{\pi\left(1.5 + \frac{h}{20}\right)^2}.$$

This is positive and decreasing as $h$ grows (the cup widens), so $h(t)$ is increasing and concave down. Its graph starts at the origin with slope $\frac{2}{2.25\pi} \approx 0.283$ in/s, bends steadily downward, and ends at $(20.8,\, 5)$ with slope $\frac{2}{3.0625\pi} \approx 0.208$ in/s.
