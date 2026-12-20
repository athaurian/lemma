---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q059"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps144"
question_number: 28
question_label: "14.4 Exercise 28"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q059.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 764)"
rubric_files: []
has_diagram: false
---

## Problem

[CAS] In each of the following problems, plot the graph of $f(x, y)$ and the corresponding gradient field $\mathbf{F} = \nabla f$ on $S = \{(x, y): -3 \le x \le 3, -3 \le y \le 3\}$. Note that, in each case, $\operatorname{curl}\mathbf{F} = \mathbf{0}$ (Theorem 14.3D), and so there is no tendency for rotation around any point.

Let $f(x, y) = \ln(\cos(x/3)) - \ln(\cos(y/3))$.
(a) Guess whether $\operatorname{div}\mathbf{F}$ is positive or negative at a few points and then calculate $\operatorname{div}\mathbf{F}$ to check on your guesses.
(b) Calculate the flux of $\mathbf{F}$ across the boundary of $S$.

## Hint

$\mathbf{F} = -\frac{1}{3}\tan(x/3)\mathbf{i} + \frac{1}{3}\tan(y/3)\mathbf{j}$, so $\operatorname{div}\mathbf{F} = \frac{1}{9}\left(\sec^2(y/3) - \sec^2(x/3)\right)$.

## Solution

Here
$$\mathbf{F} = \nabla f = -\frac{1}{3}\tan\left(\frac{x}{3}\right)\mathbf{i} + \frac{1}{3}\tan\left(\frac{y}{3}\right)\mathbf{j}.$$

(a) At a point with $|x|$ small and $|y|$ large, $\sec^2(y/3) > \sec^2(x/3)$, so the divergence should be positive there and negative when $|x|$ is large and $|y|$ small. Indeed,
$$\operatorname{div}\mathbf{F} = -\frac{1}{9}\sec^2\left(\frac{x}{3}\right) + \frac{1}{9}\sec^2\left(\frac{y}{3}\right) = \frac{1}{9}\left(\sec^2\left(\frac{y}{3}\right) - \sec^2\left(\frac{x}{3}\right)\right).$$

(b) The square $S$ is symmetric in $x$ and $y$, and the divergence changes sign under $x \leftrightarrow y$. Therefore
$$\iint_S \operatorname{div}\mathbf{F}\,dA = \frac{1}{9}\int_{-3}^3\int_{-3}^3\left(\sec^2\left(\frac{y}{3}\right) - \sec^2\left(\frac{x}{3}\right)\right)dy\,dx = \boxed{0}.$$
