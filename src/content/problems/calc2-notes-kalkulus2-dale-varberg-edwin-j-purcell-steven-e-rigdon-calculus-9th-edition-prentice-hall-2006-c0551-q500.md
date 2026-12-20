---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q500"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps115"
question_number: 47
question_label: "11.5 Exercise 47"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 597)"
rubric_files: []
has_diagram: false
---

## Problem

47. Describe in general terms the following "helical" type motions:

(a) $\mathbf{r}(t) = \sin t\,\mathbf{i} + \cos t\,\mathbf{j} + t\,\mathbf{k}$

(b) $\mathbf{r}(t) = \sin t\,\mathbf{i} + \cos t\,\mathbf{j} + t^2\,\mathbf{k}$

(c) $\mathbf{r}(t) = \sin(t^3 + \pi)\mathbf{i} + t^2\mathbf{j} + \cos(t^3 + \pi)\mathbf{k}$

(d) $\mathbf{r}(t) = t\sin t\,\mathbf{i} + t\cos t\,\mathbf{j} + t\,\mathbf{k}$

(e) $\mathbf{r}(t) = t^{-2}\sin t\,\mathbf{i} + t^{-2}\cos t\,\mathbf{j} + t\,\mathbf{k}$, $t > 0$

(f) $\mathbf{r}(t) = t^2\sin(\ln t)\mathbf{i} + \ln t\,\mathbf{j} + t^2\cos(\ln t)\mathbf{k}$, $t > 1$

## Hint

Look at the radius $r(t) = \sqrt{x^2 + y^2}$ (or the radius in the plane of oscillation) and the height as functions of $t$.

## Solution

(a) A circular helix of radius $1$ on the cylinder $x^2 + y^2 = 1$, rising at constant rate $1$, with pitch $2\pi$.

(b) The same circular motion in the $xy$-plane, but the height grows quadratically, so the turns get farther apart as $t$ increases: a helix of increasing pitch.

(c) Here $x^2 + z^2 = 1$ and $y = t^2$. The motion is a unit-circle oscillation in the $xz$-plane whose angular speed $3t^2$ grows with time, while the curve moves along the $y$-axis quadratically: a helix with accelerating oscillation and increasing pitch, opening as $y$ grows.

(d) The radius is $t$ and the height is $t$: a conical helix spiraling outward and upward at uniform rate, with pitch $2\pi$ per turn.

(e) The radius is $t^{-2}$, shrinking toward $0$ while the height $t$ grows: a funnel-shaped helix that spirals inward as it rises.

(f) In the $xz$-plane the radius is $t^2$ while the angle is $\ln t$, and the height along $y$ is $\ln t$. Since $t = e^{\ln t}$, the radius is $e^{2\ln t}$, growing exponentially with the angle: an expanding logarithmic spiral wound around the $y$-axis while rising logarithmically.
