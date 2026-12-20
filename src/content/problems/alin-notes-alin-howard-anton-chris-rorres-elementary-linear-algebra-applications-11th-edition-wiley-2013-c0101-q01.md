---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 1.9 (Applications of Linear Systems)"
paper_slug: "alin-anton-11e-es19"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 108)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "The source figure is scanned line art, so the diagram is a monochrome raster crop of the original page (no TikZ source exists)."
---
## Problem

The accompanying figure shows a network in which the flow rate and direction of flow in certain branches are known. Find the flow rates and directions of flow in the remaining branches.

![Network with known flows 50, 30, 60, 40 and an internal branch of 50](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q01-fig1-fallback.png)

## Hint

Apply conservation of flow at each node: what enters must leave.

## Solution

Label the nodes top $T$, left $L$, right $R$, bottom $B$, and let $a$ be the flow on $T \to L$, $b$ on $T \to R$, and $c$ on $L \to B$. The known data are $50$ entering $T$, $30$ leaving $L$, $60$ leaving $R$, $40$ entering $B$, and $50$ from $B$ to $R$.

Conservation at each node gives

$$\begin{aligned} T: \quad & 50 = a + b \\ R: \quad & b + 50 = 60 \\ B: \quad & 40 + c = 50 \\ L: \quad & a = 30 + c \end{aligned}$$

From $R$, $b = 10$. From $B$, $c = 10$. Then $a = 30 + 10 = 40$, and the equation at $T$ checks: $50 = 40 + 10$.

So the flows are $40$ from top to left, $10$ from top to right, and $10$ from left to bottom. All are positive, so the directions drawn are correct.
