---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q153"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.4 Closures of Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 153
question_label: "Exercise 26"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 628 / book p. 607)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use Algorithm 1 to find the transitive closures of these relations on $\{a, b, c, d, e\}$.

a) $\{(a, c), (b, d), (c, a), (d, b), (e, d)\}$

b) $\{(b, c), (b, e), (c, e), (d, a), (e, b), (e, c)\}$

c) $\{(a, b), (a, c), (a, e), (b, a), (b, c), (c, a), (c, b), (d, a), (e, d)\}$

d) $\{(a, e), (b, a), (b, d), (c, d), (d, a), (d, c), (e, a), (e, b), (e, c), (e, e)\}$

## Hint

Algorithm 1 computes $R^{*} = R \cup R^2 \cup \dots \cup R^5$ by repeated Boolean multiplication, which amounts to collecting all pairs joined by a directed path.

## Solution

Since $R^{*}$ is the set of pairs joined by a directed path, I record the cycles and connections that matter in each part.

a) The two-cycles $a \leftrightarrow c$ and $b \leftrightarrow d$ are separate components, and $e \to d$. The vertex $e$ reaches $d$ and $b$, but no path returns to $e$ and none reaches $a$ or $c$. Hence

$$R^{*} = \{(a, a), (a, c), (b, b), (b, d), (c, a), (c, c), (d, b), (d, d), (e, b), (e, d)\}.$$

b) The cycle $b \to c \to e \to b$ makes $b$, $c$, $e$ mutually reachable, while $d \to a$ and $a$ has no outgoing edge. Hence

$$R^{*} = \{(b, b), (b, c), (b, e), (c, b), (c, c), (c, e), (d, a), (e, b), (e, c), (e, e)\}.$$

c) Here $a \leftrightarrow b$ and $b \leftrightarrow c$, so $a$, $b$, $c$ are mutually reachable. The edges $d \to a$ and $e \to d$ attach $d$ and $e$ to them, and $c \to a \to e \to d$ lets the first group reach the second. Hence every vertex reaches every other one and

$$R^{*} = \{a, b, c, d, e\} \times \{a, b, c, d, e\}.$$

d) The edges $a \to e$ and $e \to a$ make $a$ and $e$ mutually reachable, $b \to a$, $d \to a$, $c \to d$ attach $b$, $d$, $c$ to them, and $e \to b$, $e \to c$, $e \to d$ reach the rest. Hence

$$R^{*} = \{a, b, c, d, e\} \times \{a, b, c, d, e\}.$$
