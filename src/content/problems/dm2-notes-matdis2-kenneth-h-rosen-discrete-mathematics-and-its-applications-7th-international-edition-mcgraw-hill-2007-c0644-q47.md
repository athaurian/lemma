---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q47"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 47
question_label: "9.6 #47"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q47.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 653 / book p. 632)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

47. In a company, the lattice model of information flow is used to control sensitive information with security classes represented by ordered pairs $(A, C)$. Here $A$ is an authority level, which may be nonproprietary (0), proprietary (1), restricted (2), or registered (3). A category $C$ is a subset of the set of all projects $\{\text{Cheetah}, \text{Impala}, \text{Puma}\}$. (Names of animals are often used as code names for projects in companies.)

a) Is information permitted to flow from $(\text{Proprietary}, \{\text{Cheetah}, \text{Puma}\})$ into $(\text{Restricted}, \{\text{Puma}\})$?

b) Is information permitted to flow from $(\text{Restricted}, \{\text{Cheetah}\})$ into $(\text{Registered}, \{\text{Cheetah}, \text{Impala}\})$?

c) Into which classes is information from $(\text{Proprietary}, \{\text{Cheetah}, \text{Puma}\})$ permitted to flow?

d) From which classes is information permitted to flow into the security class $(\text{Restricted}, \{\text{Impala}, \text{Puma}\})$?

## Hint

Information flows from $(A_1, C_1)$ into $(A_2, C_2)$ exactly when $(A_1, C_1) \preceq (A_2, C_2)$, that is, $A_1 \le A_2$ and $C_1 \subseteq C_2$. For (c) and (d) list all classes satisfying those two conditions.

## Solution

a) No. The authority level increases ($1 \le 2$), but $\{\text{Cheetah}, \text{Puma}\}$ is not a subset of $\{\text{Puma}\}$.

b) Yes. $2 \le 3$ and $\{\text{Cheetah}\} \subseteq \{\text{Cheetah}, \text{Impala}\}$.

c) The classes $(A, C)$ with $A \in \{1, 2, 3\}$ and $C \supseteq \{\text{Cheetah}, \text{Puma}\}$, that is, $C$ is $\{\text{Cheetah}, \text{Puma}\}$ or $\{\text{Cheetah}, \text{Impala}, \text{Puma}\}$. There are six such classes.

d) The classes $(A, C)$ with $A \in \{0, 1, 2\}$ and $C \subseteq \{\text{Impala}, \text{Puma}\}$, that is, the twelve classes whose category is one of $\emptyset$, $\{\text{Impala}\}$, $\{\text{Puma}\}$, $\{\text{Impala}, \text{Puma}\}$.
