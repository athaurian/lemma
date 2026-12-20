---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q64"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 36
question_label: "36"
language: "en"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q64.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 38 / book p. 24)"
rubric_files: []
has_diagram: false
---

## Problem

Solve the following system for $x$, $y$, and $z$.
$$\begin{aligned} \frac{1}{x} + \frac{2}{y} - \frac{4}{z} &= 1 \\ \frac{2}{x} + \frac{3}{y} + \frac{8}{z} &= 0 \\ -\frac{1}{x} + \frac{9}{y} + \frac{10}{z} &= 5 \end{aligned}$$

## Hint

Substitute $u = \frac{1}{x}$, $v = \frac{1}{y}$, $w = \frac{1}{z}$, solve the linear system, then invert.

## Solution

With $u = \frac{1}{x}$, $v = \frac{1}{y}$, $w = \frac{1}{z}$:
$$\begin{aligned} u + 2v - 4w &= 1 \\ 2u + 3v + 8w &= 0 \\ -u + 9v + 10w &= 5 \end{aligned}$$
Adding the first and third equations gives $11v + 6w = 6$, and adding twice the third to the second gives $21v + 28w = 10$. Solving:
$$v = \frac{54}{91}, \quad w = -\frac{8}{91}, \quad u = 1 - 2v + 4w = -\frac{7}{13}.$$
Therefore
$$x = \frac{1}{u} = -\frac{13}{7}, \quad y = \frac{1}{v} = \frac{91}{54}, \quad z = \frac{1}{w} = -\frac{91}{8}.$$