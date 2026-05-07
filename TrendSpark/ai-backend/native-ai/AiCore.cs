using System;

public class AiCore
{
    public static string GetAgeLevel(int age)
    {
        if (age <= 6) return "starter";
        if (age <= 9) return "easy";
        if (age <= 12) return "normal";
        if (age <= 15) return "hard";
        return "expert";
    }

    public static string GenerateStudyPlan(string subject, int age)
    {
        string level = GetAgeLevel(age);

        if (subject == "math")
        {
            return $"Use counting, arithmetic, patterns, and step-by-step problem solving at {level} level.";
        }

        if (subject == "science")
        {
            return $"Use observation, cause and effect, and short experiments at {level} level.";
        }

        if (subject == "english")
        {
            return $"Use vocabulary, grammar, and reading questions at {level} level.";
        }

        return $"Use mixed quizzes and study games at {level} level.";
    }

    public static void Main()
    {
        Console.WriteLine("StudySpark C# AI Core");
        Console.WriteLine(GenerateStudyPlan("math", 12));
    }
}
