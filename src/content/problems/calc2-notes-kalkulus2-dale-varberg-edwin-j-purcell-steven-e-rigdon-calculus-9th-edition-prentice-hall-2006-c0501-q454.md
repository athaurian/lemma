---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q454"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 64
question_label: "10.4 Exercise 64"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q454.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 545)"
rubric_files: []
has_diagram: false
---

## Problem

64. If $b = a$, the equations in Problem 63 are
$$x = 2a\cos t - a\cos 2t$$
$$y = 2a\sin t - a\sin 2t$$
Find a Cartesian equation of the epicycloid by eliminating the parameter $t$ between the equations.

## Hint

Compute $x^2 + y^2$ and $(x - a)^2 + y^2$ separately, and express both in terms of $\cos t$. Then eliminate $\cos t$.

## Solution

Write $z = x + iy$. Then
$$z = 2ae^{it} - ae^{2it} = ae^{it}\left(2 - e^{it}\right).$$
First,
$$x^2 + y^2 = |z|^2 = a^2\left|2 - e^{it}\right|^2 = a^2\left(5 - 4\cos t\right).$$
Next,
$$z - a = a\left(2e^{it} - e^{2it} - 1\right) = -a\left(e^{it} - 1\right)^2,$$
so
$$(x - a)^2 + y^2 = |z - a|^2 = a^2\left|e^{it} - 1\right|^4 = a^2\left(2 - 2\cos t\right)^2 = 4a^2(1 - \cos t)^2.$$
Taking square roots (both sides are nonnegative),
$$\sqrt{(x - a)^2 + y^2} = 2a(1 - \cos t).$$
From the first equation, $4a^2\cos t = 5a^2 - (x^2 + y^2)$, so
$$2a(1 - \cos t) = 2a - \frac{5a^2 - (x^2 + y^2)}{2a} = \frac{x^2 + y^2 - a^2}{2a}.$$
Therefore
$$\sqrt{(x - a)^2 + y^2} = \frac{x^2 + y^2 - a^2}{2a},$$
and squaring gives the Cartesian equation of the cardioid:
$$\left(x^2 + y^2 - a^2\right)^2 = 4a^2\left((x - a)^2 + y^2\right).$$

Check with $t = \pi$: the point is $(-3a, 0)$, and both sides equal $64a^4$.
