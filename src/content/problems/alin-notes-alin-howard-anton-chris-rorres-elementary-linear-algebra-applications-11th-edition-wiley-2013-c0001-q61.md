---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q61"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q61.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 38 / book p. 24)"
rubric_files: []
has_diagram: false
---

## Problem

Show that the following nonlinear system has 18 solutions if $0 \le \alpha \le 2\pi$, $0 \le \beta \le 2\pi$, and $0 \le \gamma \le 2\pi$.
$$\begin{aligned} \sin\alpha + 2\cos\beta + 3\tan\gamma &= 0 \\ 2\sin\alpha + 5\cos\beta + 3\tan\gamma &= 0 \\ -\sin\alpha - 5\cos\beta + 5\tan\gamma &= 0 \end{aligned}$$
[Hint: Begin by making the substitutions $x = \sin\alpha$, $y = \cos\beta$, and $z = \tan\gamma$.]

## Hint

After the substitution the system is linear in $x$, $y$, $z$. Count how many angles in the given intervals produce each required value.

## Solution

With $x = \sin\alpha$, $y = \cos\beta$, $z = \tan\gamma$ the system becomes
$$\begin{aligned} x + 2y + 3z &= 0 \\ 2x + 5y + 3z &= 0 \\ -x - 5y + 5z &= 0 \end{aligned}$$
Eliminating gives $z = 0$, then $y = 3z = 0$, then $x = 0$. So we need
$$\sin\alpha = 0, \qquad \cos\beta = 0, \qquad \tan\gamma = 0.$$
On $[0, 2\pi]$: $\sin\alpha = 0$ has 3 solutions ($\alpha = 0, \pi, 2\pi$), $\cos\beta = 0$ has 2 ($\beta = \frac{\pi}{2}, \frac{3\pi}{2}$), and $\tan\gamma = 0$ has 3 ($\gamma = 0, \pi, 2\pi$). The choices are independent, so the system has $3 \cdot 2 \cdot 3 = 18$ solutions.