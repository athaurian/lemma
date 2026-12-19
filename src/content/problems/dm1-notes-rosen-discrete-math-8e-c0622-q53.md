---
id: dm1-notes-rosen-discrete-math-8e-c0622-q53
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0622
question_number: 53
question_label: '53'
points: null
language: en
topics:
- functions-and-sequences
- proof-methods
difficulty: 2
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 633)
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q51
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q51
---

## Problem

53. Show that the relation $R$ on a set $A$ is symmetric if and only if $R = R^{-1}$, where $R^{-1}$ is the inverse relation.

## Hint

Unfold $(a, b) \in R^{-1} \iff (b, a) \in R$ and compare with the symmetry formula.

## Solution

Recall $R^{-1} = \{(b, a) \mid (a, b) \in R\}$, that is, $(a, b) \in R^{-1} \iff (b, a) \in R$.

**($\Rightarrow$)** Assume $R$ is symmetric. For any $(a, b) \in R$, symmetry gives $(b, a) \in R$, hence $(a, b) \in R^{-1}$. This proves $R \subseteq R^{-1}$. Conversely, if $(a, b) \in R^{-1}$ then $(b, a) \in R$, and symmetry gives $(a, b) \in R$. This proves $R^{-1} \subseteq R$. Hence $R = R^{-1}$.

**($\Leftarrow$)** Assume $R = R^{-1}$. If $(a, b) \in R$, then $(a, b) \in R^{-1}$, which means $(b, a) \in R$. Hence $R$ is symmetric.
