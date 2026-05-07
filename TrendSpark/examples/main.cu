#include <iostream>

__global__ void processActivity() {
}

int main() {
    processActivity<<<1, 1>>>();
    cudaDeviceSynchronize();

    std::cout << "StudySpark CUDA C++ module ready." << std::endl;
    return 0;
}
