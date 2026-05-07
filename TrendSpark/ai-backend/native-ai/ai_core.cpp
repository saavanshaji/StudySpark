#include <iostream>
#include <string>

std::string getAgeLevel(int age) {
    if (age <= 6) return "starter";
    if (age <= 9) return "easy";
    if (age <= 12) return "normal";
    if (age <= 15) return "hard";
    return "expert";
}

std::string generateRecommendation(const std::string& subject, int age) {
    std::string level = getAgeLevel(age);

    if (subject == "math") return "Practice with step-by-step questions at " + level + " level.";
    if (subject == "science") return "Use observation questions and simple experiments at " + level + " level.";
    if (subject == "history") return "Use timeline questions and memory checks at " + level + " level.";

    return "Use mixed questions and short study games at " + level + " level.";
}

int main() {
    std::cout << "StudySpark C++ AI Recommendation" << std::endl;
    std::cout << generateRecommendation("science", 12) << std::endl;
    return 0;
}
