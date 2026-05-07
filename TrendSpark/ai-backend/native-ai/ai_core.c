#include <stdio.h>
#include <string.h>

const char* get_age_level(int age) {
    if (age <= 6) return "starter";
    if (age <= 9) return "easy";
    if (age <= 12) return "normal";
    if (age <= 15) return "hard";
    return "expert";
}

void generate_ai_hint(const char* subject, int age) {
    const char* level = get_age_level(age);

    printf("StudySpark AI Hint\n");
    printf("Subject: %s\n", subject);
    printf("Age Level: %s\n", level);

    if (strcmp(subject, "math") == 0) {
        printf("Hint: Break the problem into smaller steps.\n");
    } else if (strcmp(subject, "science") == 0) {
        printf("Hint: Think about cause and effect.\n");
    } else {
        printf("Hint: Read carefully and remove wrong answers first.\n");
    }
}

int main(void) {
    generate_ai_hint("math", 12);
    return 0;
}
