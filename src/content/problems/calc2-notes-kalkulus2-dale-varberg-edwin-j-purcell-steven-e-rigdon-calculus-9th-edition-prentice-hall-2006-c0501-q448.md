---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q448"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 58
question_label: "10.4 Exercise 58"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q448.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 544)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Parts (b)-(d) are printed on page 545."
---

## Problem

58. The path of a projectile fired from level ground with a speed of $v_0$ feet per second at an angle $\alpha$ with the ground is given by the parametric equations
$$x = (v_0\cos\alpha)t, \qquad y = -16t^2 + (v_0\sin\alpha)t$$
(a) Show that the path is a parabola.
(b) Find the time of flight.
(c) Show that the range (horizontal distance traveled) is $(v_0^2/32)\sin 2\alpha$.
(d) For a given $v_0$, what value of $\alpha$ gives the largest possible range?

## Hint

For (a), eliminate $t$ using $t = x/(v_0\cos\alpha)$. For (b), solve $y = 0$ with $t > 0$, and for (d) maximize $\sin 2\alpha$.

## Solution

(a) From $x = (v_0\cos\alpha)t$ we get $t = \frac{x}{v_0\cos\alpha}$. Substituting into $y$,
$$y = -16\frac{x^2}{v_0^2\cos^2\alpha} + x\tan\alpha.$$
This has the form $y = Ax^2 + Bx$ with $A = -\frac{16}{v_0^2\cos^2\alpha} \ne 0$, so the path is a parabola (opening downward).

(b) The projectile is at ground level when $y = 0$:
$$t\left(-16t + v_0\sin\alpha\right) = 0.$$
Besides the launch time $t = 0$, this gives the time of flight
$$T = \frac{v_0\sin\alpha}{16}.$$

(c) The range is the value of $x$ at $t = T$:
$$R = (v_0\cos\alpha)\frac{v_0\sin\alpha}{16} = \frac{v_0^2\sin\alpha\cos\alpha}{16} = \frac{v_0^2}{32}\sin 2\alpha.$$

(d) For fixed $v_0$, the range is largest when $\sin 2\alpha$ is largest. Since $\sin 2\alpha \le 1$, with equality when $2\alpha = \frac{\pi}{2}$, the maximum occurs at
$$\alpha = \frac{\pi}{4},$$
and the maximum range is $v_0^2/32$.
