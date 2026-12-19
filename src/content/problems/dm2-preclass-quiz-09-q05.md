---
id: "dm2-preclass-quiz-09-q05"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 09 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-09"
question_number: 5
question_label: "5"
points: 14
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-preclass-quiz-09-q05.py"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 9_ Attempt review.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 5 correct (14.00/14.00, overall grade 100.00/100.00). Every item was answered Ya and accepted."
  - "The relation and the set are MathJax figures, recovered from the PDF structure tree alt text and checked against 300 DPI renders."
  - "No answer key is printed for this question. The answers are verified by pipeline/verify/dm2-preclass-quiz-09-q05.py."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Perhatikan relasi $R$ berikut,

$$R = \{(1,1),(1,2),(1,3),(1,4),(2,2),(2,3),(2,4),(3,3),(3,4),(4,4)\}$$

pada $\{1,2,3,4\}$.

1. Apakah $R$ bersifat refleksif?
2. Apakah $R$ bersifat antisimetri?
3. Apakah $R$ bersifat transitif?
4. Apakah elemen $1$ dan $2$ comparable pada $R$?
5. Apakah elemen $1$ dan $3$ comparable pada $R$?
6. Apakah elemen $1$ dan $4$ comparable pada $R$?
7. Apakah elemen $2$ dan $3$ comparable pada $R$?
8. Apakah elemen $2$ dan $4$ comparable pada $R$?
9. Apakah elemen $3$ dan $4$ comparable pada $R$?
10. Berdasarkan jawaban-jawaban di atas, dapat disimpulkan bahwa relasi $R$ merupakan total order

## Hint

List the pairs of $R$ and notice that $(i,j) \in R$ exactly when $i \le j$. A relation is total when every two elements are comparable in at least one direction.

## Solution

$R$ contains exactly the pairs $(i,j)$ with $i \le j$ on $\{1,2,3,4\}$, which makes it the usual order relation on that set.

1. **Reflexive:** Ya. $(1,1)$, $(2,2)$, $(3,3)$ and $(4,4)$ are all in $R$.
2. **Antisymmetric:** Ya. If $(i,j) \in R$ and $(j,i) \in R$, then $i \le j$ and $j \le i$, which means $i = j$.
3. **Transitive:** Ya. If $i \le j$ and $j \le k$, then $i \le k$, which means $(i,k) \in R$.
4. **$1$ and $2$ comparable:** Ya, since $(1,2) \in R$.
5. **$1$ and $3$ comparable:** Ya, since $(1,3) \in R$.
6. **$1$ and $4$ comparable:** Ya, since $(1,4) \in R$.
7. **$2$ and $3$ comparable:** Ya, since $(2,3) \in R$.
8. **$2$ and $4$ comparable:** Ya, since $(2,4) \in R$.
9. **$3$ and $4$ comparable:** Ya, since $(3,4) \in R$.
10. **Total order:** Ya. $R$ is a partial order (items 1 to 3) and every pair of elements is comparable (items 4 to 9).

All ten answers are Ya.
