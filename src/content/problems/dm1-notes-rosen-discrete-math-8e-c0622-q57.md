---
id: dm1-notes-rosen-discrete-math-8e-c0622-q57
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0622
question_number: 57
question_label: '57'
points: null
language: en
topics:
- functions-and-sequences
- proof-methods
- mathematical-induction
difficulty: 2
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 633)
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q55
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q55
---

## Problem

57. Let $R$ be a relation that is reflexive and transitive. Prove that $R^n = R$ for all positive integers $n$.

## Hint

Induct on $n$. The key step is $R^2 = R$: transitivity gives $R^2 \subseteq R$, and reflexivity gives $R \subseteq R^2$.

## Solution

First prove $R^2 = R$.

- $R^2 \subseteq R$: if $(a, c) \in R^2$ then $(a, b), (b, c) \in R$ for some $b$, and transitivity gives $(a, c) \in R$.
- $R \subseteq R^2$: if $(a, c) \in R$, then $(a, c) \in R$ and $(c, c) \in R$ by reflexivity, so $(a, c) \in R^2$.

Now induct on $n \geq 1$.

**Base case.** $R^1 = R$.

**Inductive step.** Assume $R^n = R$. Then
$$R^{n+1} = R^n \circ R = R \circ R = R^2 = R.$$

By induction, $R^n = R$ for every positive integer $n$.
