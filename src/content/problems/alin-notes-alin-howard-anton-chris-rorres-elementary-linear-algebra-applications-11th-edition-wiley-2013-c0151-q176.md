---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q176"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es35"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q176.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 194 / book p. 180)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Figure Ex-31 was transcribed into coordinates: P=(2,0,1), Q=(2,1,0), and F directed from Q toward (0,1,1)."
---

## Problem

31. The accompanying figure shows a force $\mathbf{F}$ of $1000\text{ N}$ applied to the corner of a box.

(a) Find the scalar moment of $\mathbf{F}$ about the point $P$.

(b) Find the direction angles of the vector moment of $\mathbf{F}$ about the point $P$ to the nearest degree. [See directions for Exercises 21-25 of Section 3.2.]

The figure shows a box $2\text{ m}$ deep, $1\text{ m}$ wide, and $1\text{ m}$ tall. Taking the front-bottom-left corner as the origin, $P$ is the corner $(2, 0, 1)$ and the force is applied at $Q(2, 1, 0)$, directed from $Q$ toward the corner $(0, 1, 1)$.

## Hint

The vector moment about $P$ is $\boldsymbol{\tau} = \mathbf{F}\times\mathbf{d}$ with $\mathbf{d} = \overrightarrow{PQ}$; the scalar moment is $\lVert\boldsymbol{\tau}\rVert = \lVert\mathbf{F}\rVert\lVert\mathbf{d}\rVert\sin\theta$.

## Solution

$\mathbf{d} = Q - P = (0, 1, -1)$ and $\mathbf{F}$ has magnitude $1000$ and direction $(-2, 0, 1)$, so

$$\mathbf{F} = \frac{1000}{\sqrt{5}}(-2, 0, 1).$$

(a) $\boldsymbol{\tau} = \mathbf{F}\times\mathbf{d} = \dfrac{1000}{\sqrt{5}}(-1, -2, -2)$, whose length is

$$\lVert\boldsymbol{\tau}\rVert = \frac{1000}{\sqrt{5}}\cdot3 = 600\sqrt{5} \approx 1342\text{ N}\cdot\text{m}.$$

(b) For $\boldsymbol{\tau} = \dfrac{1000}{\sqrt{5}}(-1, -2, -2)$:

$$\cos\alpha = -\tfrac{1}{3}, \quad \cos\beta = -\tfrac{2}{3}, \quad \cos\gamma = -\tfrac{2}{3},$$

so to the nearest degree $\alpha \approx 109^\circ$, $\beta \approx 132^\circ$, $\gamma \approx 132^\circ$.
