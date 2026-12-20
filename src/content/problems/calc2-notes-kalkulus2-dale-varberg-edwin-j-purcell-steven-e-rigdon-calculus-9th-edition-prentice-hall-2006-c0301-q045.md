---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q045"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.4, Problem Set 5.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps54"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"

source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 309)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that the wheel of Problem 18 turns at a constant rate $\omega = d\theta/dt$, where $t$ is time. Then $\theta = \omega t$.

(a) Show that the speed $ds/dt$ of $P$ along the cycloid is

$$\frac{ds}{dt} = 2a\omega\left|\sin\frac{\omega t}{2}\right|$$

(b) When is the speed a maximum and when is it a minimum?

(c) Explain why a bug on a wheel of a car going 60 miles per hour is sometimes traveling at 120 miles per hour.

## Hint

Substitute $\theta = \omega t$ into the parametric equations of the cycloid and compute $\sqrt{(dx/dt)^2 + (dy/dt)^2}$. For (c), add the velocity of the center to the velocity relative to the center.

## Solution

(a) With $\theta = \omega t$,

$$x = a(\omega t - \sin\omega t), \qquad y = a(1 - \cos\omega t).$$

Differentiating,

$$\frac{dx}{dt} = a\omega(1 - \cos\omega t), \qquad \frac{dy}{dt} = a\omega\sin\omega t.$$

Then

$$\frac{ds}{dt} = \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2} = a\omega\sqrt{(1-\cos\omega t)^2 + \sin^2\omega t} = a\omega\sqrt{2 - 2\cos\omega t}.$$

Since $1 - \cos\omega t = 2\sin^2(\omega t/2)$,

$$\frac{ds}{dt} = a\omega\sqrt{4\sin^2\frac{\omega t}{2}} = 2a\omega\left|\sin\frac{\omega t}{2}\right|.$$

(b) The speed is a maximum, $2a\omega$, when $\left|\sin\frac{\omega t}{2}\right| = 1$, that is when $\omega t = (2k+1)\pi$ for an integer $k$. These are the times when $P$ is at the top of the wheel. The speed is a minimum, $0$, when $\omega t = 2k\pi$, that is when $P$ touches the ground at a cusp.

(c) The center of the wheel moves forward at 60 miles per hour. Relative to the center, the point on the rim moves at the same speed 60 miles per hour. At the top of the wheel the two velocities point the same way, so they add to 120 miles per hour. At the bottom they oppose and cancel to zero. So the bug's speed varies between 0 and 120 miles per hour depending on its position on the wheel.
