---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q227"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 227
question_label: "Exercise 65"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 639 / book p. 618)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Suppose we use Theorem 2 to form a partition $P$ from an equivalence relation $R$. What is the equivalence relation $R^{-1}$ that results if we use Theorem 2 again to form an equivalence relation from $P$?

## Hint

The partition consists of the equivalence classes of $R$. Rebuilding the relation from its classes returns the same relation.

## Solution

$R^{-1} = R$.

The blocks of $P$ are the equivalence classes of $R$. The relation formed from $P$ is
$$\{(x, y) : x \text{ and } y \text{ lie in the same block of } P\} = \{(x, y) : [x]_R = [y]_R\} = R.$$
This relation is symmetric, so it equals its inverse $R^{-1}$. Hence the equivalence relation that results is $R$ itself.
