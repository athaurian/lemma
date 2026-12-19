---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q55
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 55
question_label: Exercise 55
points: null
language: en
topics:
- relations
difficulty: 2
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 604 / book p. 583)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0622-q57
---

## Problem

Let $R$ be a relation that is reflexive and transitive. Prove that $R^n = R$ for all positive integers $n$.

## Hint

First show $R^2 = R$: transitivity gives $R^2 \subseteq R$, and reflexivity gives $R \subseteq R^2$ by inserting $(b,b)$ between $(a,b)$ and $(b,c)$.

## Solution

Claim: $R^2 = R$.

$R^2 \subseteq R$ is exactly transitivity: if $(a,b) \in R$ and $(b,c) \in R$, then $(a,c) \in R$.

$R \subseteq R^2$: if $(a,b) \in R$, then $(a,b) \in R$ and, by reflexivity, $(b,b) \in R$, so $(a,b) \in R \circ R = R^2$.

Now prove $R^n = R$ by induction on $n$. For $n = 1$ it is trivial. If $R^n = R$, then

$$R^{n+1} = R^n \circ R = R \circ R = R^2 = R.$$

Hence $R^n = R$ for every positive integer $n$.