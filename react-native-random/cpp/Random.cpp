#include "Random.hpp"
#include <algorithm> // Required for std::shuffle

namespace margelo::nitro::random {

  // --- Numbers & Booleans ---

  double Random::randomInt(double min, double max) {
    std::uniform_int_distribution<long long> dist(static_cast<long long>(min), static_cast<long long>(max));
    return static_cast<double>(dist(_engine));
  }

  double Random::randomFloat(double min, double max) {
    std::uniform_real_distribution<double> dist(min, max);
    return dist(_engine);
  }

  bool Random::randomBool() {
    std::bernoulli_distribution dist(0.5);
    return dist(_engine);
  }

  // --- Shuffling ---

  std::vector<double> Random::shuffleNumbers(const std::vector<double>& array) {
    auto result = array;
    std::shuffle(result.begin(), result.end(), _engine);
    return result;
  }

  std::vector<std::string> Random::shuffleStrings(const std::vector<std::string>& array) {
    auto result = array;
    std::shuffle(result.begin(), result.end(), _engine);
    return result;
  }

  std::vector<std::shared_ptr<AnyMap>> Random::shuffleObjects(const std::vector<std::shared_ptr<AnyMap>>& array) {
    auto result = array;
    std::shuffle(result.begin(), result.end(), _engine);
    return result;
  }

  // --- Picking ---

  double Random::pickNumber(const std::vector<double>& array) {
    if (array.empty()) return 0;
    std::uniform_int_distribution<size_t> dist(0, array.size() - 1);
    return array[dist(_engine)];
  }

  std::string Random::pickString(const std::vector<std::string>& array) {
    if (array.empty()) return "";
    std::uniform_int_distribution<size_t> dist(0, array.size() - 1);
    return array[dist(_engine)];
  }

  std::shared_ptr<AnyMap> Random::pickObject(const std::vector<std::shared_ptr<AnyMap>>& array) {
    if (array.empty()) return nullptr;
    std::uniform_int_distribution<size_t> dist(0, array.size() - 1);
    return array[dist(_engine)];
  }

} // namespace margelo::nitro::random
