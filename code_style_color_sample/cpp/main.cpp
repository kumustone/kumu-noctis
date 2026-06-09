#include <iostream>
#include <memory>
#include <vector>
#include <map>
#include <stdexcept>

// **宏定义**
#define MAX_PERSONS 5
#define COMPANY_EMPLOYEES_LIMIT 1000
#define ERROR_MSG "Invalid data detected!"

// **全局变量**
std::map<std::string, int> ageDatabase;

// **普通函数**
void addGlobalData(const std::string& name, int age) {
    ageDatabase[name] = age;
}

// **基类：抽象实体**
class Entity {
protected:
    std::string name;
public:
    Entity(std::string n) : name(std::move(n)) {}
    virtual void displayInfo() const = 0;
    virtual ~Entity() = default;
};

// 人员类
class Person : public Entity {
private:
    int age;
public:
    Person(std::string n, int a) : Entity(std::move(n)), age(a) {
        if (age < 0) throw std::invalid_argument(ERROR_MSG);
        addGlobalData(name, age); // 记录到全局变量
    }
    void displayInfo() const override {
        std::cout << "Person - Name: " << name << ", Age: " << age << std::endl;
    }
};

// **公司类**
class Company : public Entity {
private:
    int employeeCount;
public:
    Company(std::string n, int count) : Entity(std::move(n)), employeeCount(count) {
        if (count > COMPANY_EMPLOYEES_LIMIT) throw std::invalid_argument(ERROR_MSG);
    }
    void displayInfo() const override {
        std::cout << "Company - Name: " << name << ", Employees: " << employeeCount << std::endl;
    }
};

// **模板类：存储实体**
template <typename T>
class Repository {
private:
    std::vector<std::shared_ptr<T>> items;
public:
    void addItem(std::shared_ptr<T> item) {
        if (items.size() >= MAX_PERSONS) {
            throw std::overflow_error("Repository full!");
        }
        items.push_back(std::move(item));
    }
    void showAll() const {
        for (const auto& item : items) {
            item->displayInfo();
        }
    }
};

// **简洁的 main 函数**
int main() {
    Repository<Entity> repo;

    try {
        repo.addItem(std::make_shared<Person>("Alice", 30));
        repo.addItem(std::make_shared<Company>("TechCorp", 500));

        repo.showAll();

        std::cout << "\nGlobal Age Data:\n";
        for (const auto& entry : ageDatabase) {
            std::cout << entry.first << ": " << entry.second << " years old\n";
        }

    } catch (const std::exception& e) {
        std::cerr << "Error: " << e.what() << std::endl;
    }

    return 0;
}
