---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q028"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 75
question_label: "7.2 Exercise 75"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 401)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The quantity

$$a_n = \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\sin nx \, dx$$

plays an important role in applied mathematics. Show that if $f'(x)$ is continuous on $[-\pi, \pi]$, then $\lim_{n\to\infty} a_n = 0$. *Hint:* Integration by parts.

## Hint

Integrate by parts with $u = f(x)$, $dv = \sin nx\,dx$, then bound the resulting integral using the continuity of $f'$ on a closed interval.

## Solution

Take $u = f(x)$ and $dv = \sin nx \, dx$, so $du = f'(x)dx$ and $v = -\frac{\cos nx}{n}$. Then

$$a_n = \frac{1}{\pi}\left(\left[-f(x)\frac{\cos nx}{n}\right]_{-\pi}^{\pi} + \frac{1}{n}\int_{-\pi}^{\pi} f'(x)\cos nx \, dx\right).$$

Since $\cos(n\pi) = \cos(-n\pi) = (-1)^n$, the boundary term equals

$$-\frac{(-1)^n}{\pi n}\left(f(\pi) - f(-\pi)\right).$$

Because $f'$ is continuous on the closed interval $[-\pi, \pi]$, it is bounded there: $|f'(x)| \le M$ for some constant $M$. Hence

$$\left|\int_{-\pi}^{\pi} f'(x)\cos nx \, dx\right| \le \int_{-\pi}^{\pi}|f'(x)|\,dx \le 2\pi M.$$

Combining the bounds,

$$|a_n| \le \frac{|f(\pi) - f(-\pi)|}{\pi n} + \frac{2M}{n},$$

and the right-hand side tends to $0$ as $n \to \infty$. Therefore

$$\boxed{\lim_{n\to\infty} a_n = 0}.$$

