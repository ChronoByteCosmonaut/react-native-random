#pragma once
#include "HybridRandomSpec.hpp"
#include <random>

namespace margelo::nitro::random
{
  class Random : public HybridRandomSpec
  {
  public:
    Random() : HybridObject(TAG) {}
    // Implement the specific method you asked for
    std::shared_ptr<AnyMap> pickObject(const std::vector<std::shared_ptr<AnyMap>> &array) override;

    // You must also declare the others to make the class concrete
    double randomInt(double min, double max) override;
    double randomFloat(double min, double max) override;
    bool randomBool() override;
    std::vector<double> shuffleNumbers(const std::vector<double> &array) override;
    std::vector<std::string> shuffleStrings(const std::vector<std::string> &array) override;
    std::vector<std::shared_ptr<AnyMap>> shuffleObjects(const std::vector<std::shared_ptr<AnyMap>> &array) override;
    double pickNumber(const std::vector<double> &array) override;
    std::string pickString(const std::vector<std::string> &array) override;

  private:
    std::mt19937 _engine{std::random_device{}()};
  };
}
