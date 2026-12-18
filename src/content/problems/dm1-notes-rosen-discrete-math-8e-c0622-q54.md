---
id: "dm1-notes-rosen-discrete-math-8e-c0622-q54"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0622"
question_number: 54
question_label: "54"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 633)"
has_diagram: false
has_illegible: false
---

## Problem

54. Show that the relation $R$ on a set $A$ is antisymmetric if and only if $R \cap R^{-1}$ is a subset of the diagonal relation $\Delta = \{(a, a) \mid a \in A\}$.

## Hint

$(a, b) \in R \cap R^{-1}$ exactly when both $(a, b)$ and $(b, a)$ belong to $R$.

## Solution

Note that $(a, b) \in R \cap R^{-1}$ iff $(a, b) \in R$ and $(b, a) \in R$.

**($\Rightarrow$)** Assume $R$ is antisymmetric. If $(a, b) \in R \cap R^{-1}$, then $(a, b), (b, a) \in R$, so antisymmetry gives $a = b$, that is, $(a, b) \in \Delta$. Hence $R \cap R^{-1} \subseteq \Delta$.

**($\Leftarrow$)** Assume $R \cap R^{-1} \subseteq \Delta$. If $(a, b), (b, a) \in R$, then $(a, b) \in R \cap R^{-1} \subseteq \Delta$, so $a = b$. Hence $R$ is antisymmetric.
