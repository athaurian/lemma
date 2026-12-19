---
id: dm1-notes-rosen-discrete-math-8e-c0622-q22
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0622
question_number: 22
question_label: '22'
points: null
language: en
topics:
- functions-and-sequences
- proof-methods
difficulty: 2
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 632)
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q22
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q22
---

## Problem

22. Must an asymmetric relation also be antisymmetric? Must an antisymmetric relation be asymmetric? Give reasons for your answers.

## Hint

Compare the two formulas: asymmetry is $(a, b) \in R \to (b, a) \notin R$, antisymmetry is $(a, b) \in R \land (b, a) \in R \to a = b$. One implication is universal, the other fails on diagonal pairs.

## Solution

**Yes, an asymmetric relation is antisymmetric.** Suppose $R$ is asymmetric and $(a, b), (b, a) \in R$. From $(a, b) \in R$ asymmetry gives $(b, a) \notin R$, contradicting $(b, a) \in R$. Hence the premise is false, and the implication $(a, b) \in R \land (b, a) \in R \to a = b$ holds.

**No, an antisymmetric relation need not be asymmetric.** On $A = \{1\}$, the relation $R = \{(1, 1)\}$ is antisymmetric (the only pair forces $a = b = 1$) but not asymmetric, since $(1, 1) \in R$ requires $(1, 1) \notin R$.

In short, an antisymmetric relation may contain diagonal pairs, an asymmetric relation never does.
