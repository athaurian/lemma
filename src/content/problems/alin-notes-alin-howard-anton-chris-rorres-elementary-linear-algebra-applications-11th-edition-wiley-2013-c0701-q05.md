---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.17 (Harvesting of Animal Populations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1017"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 704 / book p. 690)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that all of the $J$th class and a certain fraction $h_I$ of the $I$th class of an animal population is to be periodically harvested $(1 \le I < J \le n)$. Calculate $h_I$.

## Hint

Set $h_J = 1$, $h_I = h$, and all other $h_i = 0$ in Equation (4). The terms with index $k \ge J$ disappear because $(1-h_J) = 0$.

## Solution

With $h_J = 1$, $h_I = h$, and all other $h_i = 0$, Equation (4) reads
$$\underbrace{\sum_{k=1}^{I-1} a_kb_1\cdots b_{k-1}}_{S_{<I}} + (1-h)\underbrace{\sum_{k=I}^{J-1} a_kb_1\cdots b_{k-1}}_{S_{I,J}} = 1,$$
because every term $a_kb_1\cdots b_{k-1}(1-h_2)\cdots(1-h_k)$ with $k \ge J$ contains the factor $1-h_J = 0$.

Writing $S_{<J} = S_{<I} + S_{I,J}$, we get $S_{<J} - hS_{I,J} = 1$, so
$$h_I = \frac{S_{<J}-1}{S_{I,J}} = \frac{a_1 + a_2b_1 + \cdots + a_{J-1}b_1\cdots b_{J-2} - 1}{a_I b_1\cdots b_{I-1} + a_{I+1}b_1\cdots b_I + \cdots + a_{J-1}b_1\cdots b_{J-2}}.$$
The fraction is admissible only when $0 \le h_I \le 1$.
